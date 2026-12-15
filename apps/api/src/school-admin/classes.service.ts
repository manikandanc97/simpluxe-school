import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Prisma } from '../../generated/prisma/client.js';
import {
  EnrollmentStatus,
  MembershipRole,
} from '../../generated/prisma/enums.js';
import { PrismaService } from '../database/prisma.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import type {
  CreateClassDto,
  CreateSectionDto,
  UpdateClassDto,
  UpdateSectionDto,
} from './dto/classes.dto.js';

type ClassRecord = {
  id: string;
  name: string;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
};

type SectionRecord = {
  id: string;
  academicYearId: string;
  classId: string;
  name: string;
  capacity: number | null;
  createdAt: Date;
  updatedAt: Date;
};

@Injectable()
export class ClassesService {
  constructor(private readonly prisma: PrismaService) {}

  async list(tenant: TenantContext, requestedAcademicYearId?: string) {
    return this.withTenant(tenant, async (tx, schoolId) => {
      const academicYears = await tx.academicYear.findMany({
        where: { schoolId },
        orderBy: [{ isCurrent: 'desc' }, { startDate: 'desc' }, { name: 'asc' }],
        select: {
          id: true,
          name: true,
          isCurrent: true,
        },
      });

      let selectedAcademicYearId: string | null = null;
      if (requestedAcademicYearId) {
        const matched = academicYears.find(
          (year) => year.id === requestedAcademicYearId,
        );
        if (!matched) {
          throw new NotFoundException('Academic year not found.');
        }
        selectedAcademicYearId = matched.id;
      } else if (academicYears.length > 0) {
        selectedAcademicYearId =
          academicYears.find((year) => year.isCurrent)?.id ??
          academicYears[0].id;
      }

      const [classes, sections, enrollmentGroups] = await Promise.all([
        tx.class.findMany({
          where: { schoolId },
          orderBy: [{ displayOrder: 'asc' }, { name: 'asc' }],
          select: {
            id: true,
            name: true,
            displayOrder: true,
            createdAt: true,
            updatedAt: true,
          },
        }),
        selectedAcademicYearId
          ? tx.section.findMany({
              where: { schoolId, academicYearId: selectedAcademicYearId },
              orderBy: [{ name: 'asc' }],
              select: {
                id: true,
                academicYearId: true,
                classId: true,
                name: true,
                capacity: true,
                createdAt: true,
                updatedAt: true,
              },
            })
          : Promise.resolve([]),
        selectedAcademicYearId
          ? tx.studentEnrollment.groupBy({
              by: ['sectionId'],
              where: {
                schoolId,
                academicYearId: selectedAcademicYearId,
                status: EnrollmentStatus.ACTIVE,
              },
              _count: { _all: true },
            })
          : Promise.resolve([]),
      ]);

      const enrollmentCountBySection = new Map<string, number>();
      for (const group of enrollmentGroups) {
        enrollmentCountBySection.set(group.sectionId, group._count._all);
      }

      const sectionsByClass = new Map<
        string,
        Array<SectionRecord & { enrolledStudentCount: number }>
      >();
      for (const section of sections) {
        const list = sectionsByClass.get(section.classId) ?? [];
        list.push({
          ...section,
          enrolledStudentCount: enrollmentCountBySection.get(section.id) ?? 0,
        });
        sectionsByClass.set(section.classId, list);
      }

      let totalEnrolledStudents = 0;
      const items = classes.map((cls) => {
        const classSections = sectionsByClass.get(cls.id) ?? [];
        const enrolledStudentCount = classSections.reduce(
          (sum, section) => sum + section.enrolledStudentCount,
          0,
        );
        totalEnrolledStudents += enrolledStudentCount;
        return {
          ...cls,
          sectionCount: classSections.length,
          enrolledStudentCount,
          sections: classSections,
        };
      });

      return {
        academicYears,
        selectedAcademicYearId,
        summary: {
          totalClasses: classes.length,
          totalSections: sections.length,
          totalEnrolledStudents,
        },
        items,
      };
    });
  }

  async createClass(tenant: TenantContext, dto: CreateClassDto) {
    return this.withTenant(tenant, async (tx, schoolId) => {
      await this.ensureUniqueClassName(tx, schoolId, dto.name);

      const created = await tx.class.create({
        data: {
          schoolId,
          name: dto.name,
          displayOrder: dto.displayOrder ?? 0,
        },
        select: {
          id: true,
          name: true,
          displayOrder: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      await this.audit(
        tx,
        tenant,
        schoolId,
        'CLASS_CREATED',
        'class',
        created.id,
        {
          name: created.name,
          displayOrder: created.displayOrder,
        },
      );

      return created;
    });
  }

  async updateClass(
    tenant: TenantContext,
    classId: string,
    dto: UpdateClassDto,
  ) {
    return this.withTenant(tenant, async (tx, schoolId) => {
      const existing = await this.requireClass(tx, schoolId, classId);
      const name = dto.name ?? existing.name;
      const displayOrder = dto.displayOrder ?? existing.displayOrder;

      if (dto.name !== undefined) {
        await this.ensureUniqueClassName(tx, schoolId, name, classId);
      }

      const updated = await tx.class.update({
        where: { schoolId_id: { schoolId, id: classId } },
        data: { name, displayOrder },
        select: {
          id: true,
          name: true,
          displayOrder: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      await this.audit(
        tx,
        tenant,
        schoolId,
        'CLASS_UPDATED',
        'class',
        updated.id,
        {
          name: updated.name,
          displayOrder: updated.displayOrder,
        },
      );

      return updated;
    });
  }

  async deleteClass(tenant: TenantContext, classId: string) {
    return this.withTenant(tenant, async (tx, schoolId) => {
      const existing = await this.requireClass(tx, schoolId, classId);
      const sectionCount = await tx.section.count({
        where: { schoolId, classId },
      });
      if (sectionCount > 0) {
        throw new ConflictException(
          'This class cannot be deleted because sections reference it.',
        );
      }

      await tx.class.delete({
        where: { schoolId_id: { schoolId, id: classId } },
      });

      await this.audit(
        tx,
        tenant,
        schoolId,
        'CLASS_DELETED',
        'class',
        classId,
        {
          name: existing.name,
        },
      );

      return { deleted: true, id: classId };
    });
  }

  async createSection(
    tenant: TenantContext,
    classId: string,
    dto: CreateSectionDto,
  ) {
    return this.withTenant(tenant, async (tx, schoolId) => {
      await Promise.all([
        this.requireClass(tx, schoolId, classId),
        this.requireAcademicYear(tx, schoolId, dto.academicYearId),
      ]);

      await this.ensureUniqueSectionName(
        tx,
        schoolId,
        dto.academicYearId,
        classId,
        dto.name,
      );

      const created = await tx.section.create({
        data: {
          schoolId,
          academicYearId: dto.academicYearId,
          classId,
          name: dto.name,
          capacity: dto.capacity ?? null,
        },
        select: {
          id: true,
          academicYearId: true,
          classId: true,
          name: true,
          capacity: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      await this.audit(
        tx,
        tenant,
        schoolId,
        'SECTION_CREATED',
        'section',
        created.id,
        {
          classId,
          academicYearId: dto.academicYearId,
          name: created.name,
          capacity: created.capacity,
        },
      );

      return {
        ...created,
        enrolledStudentCount: 0,
      };
    });
  }

  async updateSection(
    tenant: TenantContext,
    sectionId: string,
    dto: UpdateSectionDto,
  ) {
    return this.withTenant(tenant, async (tx, schoolId) => {
      const existing = await this.requireSection(tx, schoolId, sectionId);
      const name = dto.name ?? existing.name;
      const capacity =
        dto.capacity === undefined ? existing.capacity : dto.capacity;

      if (dto.name !== undefined) {
        await this.ensureUniqueSectionName(
          tx,
          schoolId,
          existing.academicYearId,
          existing.classId,
          name,
          sectionId,
        );
      }

      const enrolledStudentCount = await tx.studentEnrollment.count({
        where: {
          schoolId,
          sectionId,
          academicYearId: existing.academicYearId,
          status: EnrollmentStatus.ACTIVE,
        },
      });

      if (capacity !== null && capacity < enrolledStudentCount) {
        throw new BadRequestException(
          `Capacity cannot be less than the ${enrolledStudentCount} currently enrolled students.`,
        );
      }

      const updated = await tx.section.update({
        where: { schoolId_id: { schoolId, id: sectionId } },
        data: { name, capacity },
        select: {
          id: true,
          academicYearId: true,
          classId: true,
          name: true,
          capacity: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      await this.audit(
        tx,
        tenant,
        schoolId,
        'SECTION_UPDATED',
        'section',
        updated.id,
        {
          classId: updated.classId,
          academicYearId: updated.academicYearId,
          name: updated.name,
          capacity: updated.capacity,
        },
      );

      return {
        ...updated,
        enrolledStudentCount,
      };
    });
  }

  async deleteSection(tenant: TenantContext, sectionId: string) {
    return this.withTenant(tenant, async (tx, schoolId) => {
      const existing = await this.requireSection(tx, schoolId, sectionId);
      const [enrollmentCount, teacherAssignmentCount] = await Promise.all([
        tx.studentEnrollment.count({ where: { schoolId, sectionId } }),
        tx.teacherSectionAssignment.count({ where: { schoolId, sectionId } }),
      ]);

      if (enrollmentCount > 0 || teacherAssignmentCount > 0) {
        throw new ConflictException(
          'This section cannot be deleted because student enrollments or teacher assignments reference it.',
        );
      }

      await tx.section.delete({
        where: { schoolId_id: { schoolId, id: sectionId } },
      });

      await this.audit(
        tx,
        tenant,
        schoolId,
        'SECTION_DELETED',
        'section',
        sectionId,
        {
          classId: existing.classId,
          academicYearId: existing.academicYearId,
          name: existing.name,
        },
      );

      return { deleted: true, id: sectionId };
    });
  }

  private withTenant<T>(
    tenant: TenantContext,
    fn: (tx: Prisma.TransactionClient, schoolId: string) => Promise<T>,
  ): Promise<T> {
    if (!tenant.activeRoles.includes(MembershipRole.SCHOOL_ADMIN)) {
      throw new ForbiddenException('School Admin privileges are required.');
    }
    const schoolId = tenant.activeSchoolId;
    if (!schoolId) {
      throw new BadRequestException('An active school is required.');
    }
    return this.prisma.runInTenantTransaction(
      { userId: tenant.user.id, schoolId, isSuperAdmin: false },
      (tx) => fn(tx, schoolId),
    );
  }

  private async requireClass(
    tx: Prisma.TransactionClient,
    schoolId: string,
    classId: string,
  ): Promise<ClassRecord> {
    const record = await tx.class.findFirst({
      where: { id: classId, schoolId },
      select: {
        id: true,
        name: true,
        displayOrder: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!record) {
      throw new NotFoundException('Class not found.');
    }
    return record;
  }

  private async requireAcademicYear(
    tx: Prisma.TransactionClient,
    schoolId: string,
    academicYearId: string,
  ): Promise<{ id: string }> {
    const record = await tx.academicYear.findFirst({
      where: { id: academicYearId, schoolId },
      select: { id: true },
    });
    if (!record) {
      throw new NotFoundException('Academic year not found.');
    }
    return record;
  }

  private async requireSection(
    tx: Prisma.TransactionClient,
    schoolId: string,
    sectionId: string,
  ): Promise<SectionRecord> {
    const record = await tx.section.findFirst({
      where: { id: sectionId, schoolId },
      select: {
        id: true,
        academicYearId: true,
        classId: true,
        name: true,
        capacity: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!record) {
      throw new NotFoundException('Section not found.');
    }
    return record;
  }

  private async ensureUniqueClassName(
    tx: Prisma.TransactionClient,
    schoolId: string,
    name: string,
    excludeId?: string,
  ): Promise<void> {
    const duplicate = await tx.class.findFirst({
      where: {
        schoolId,
        id: excludeId ? { not: excludeId } : undefined,
        name: { equals: name, mode: 'insensitive' },
      },
      select: { id: true },
    });
    if (duplicate) {
      throw new ConflictException('A class with this name already exists.');
    }
  }

  private async ensureUniqueSectionName(
    tx: Prisma.TransactionClient,
    schoolId: string,
    academicYearId: string,
    classId: string,
    name: string,
    excludeId?: string,
  ): Promise<void> {
    const duplicate = await tx.section.findFirst({
      where: {
        schoolId,
        academicYearId,
        classId,
        id: excludeId ? { not: excludeId } : undefined,
        name: { equals: name, mode: 'insensitive' },
      },
      select: { id: true },
    });
    if (duplicate) {
      throw new ConflictException(
        'A section with this name already exists for this class and academic year.',
      );
    }
  }

  private audit(
    tx: Prisma.TransactionClient,
    tenant: TenantContext,
    schoolId: string,
    action: string,
    entityType: 'class' | 'section',
    entityId: string,
    metadata: Prisma.InputJsonValue,
  ) {
    return tx.auditLog.create({
      data: {
        schoolId,
        actorUserId: tenant.user.id,
        action,
        entityType,
        entityId,
        metadata,
      },
    });
  }
}
