import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  EnrollmentStatus,
  MembershipRole,
  MembershipStatus,
} from '../../generated/prisma/enums.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';

@Injectable()
export class TeacherService {
  constructor(private readonly tenantContextService: TenantContextService) {}

  private assertTeacher(tenant: TenantContext): string {
    if (
      tenant.isSuperAdmin ||
      !tenant.activeSchoolId ||
      !tenant.activeRoles.includes(MembershipRole.TEACHER)
    ) {
      throw new ForbiddenException('Teacher access required');
    }
    return tenant.activeSchoolId;
  }

  async getWorkspace(tenant: TenantContext, requestedAcademicYearId?: string) {
    const schoolId = this.assertTeacher(tenant);

    return this.tenantContextService.runInContext(tenant, async (tx) => {
      const membership = await tx.schoolMembership.findFirst({
        where: {
          schoolId,
          userId: tenant.user.id,
          role: MembershipRole.TEACHER,
          status: MembershipStatus.ACTIVE,
        },
        select: { id: true },
      });

      if (!membership) {
        throw new ForbiddenException(
          'Your teacher membership is not active for this school.',
        );
      }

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
          academicYears.find((year) => year.isCurrent)?.id ?? academicYears[0].id;
      }

      const rawAssignments = selectedAcademicYearId
        ? await tx.teacherSectionAssignment.findMany({
            where: {
              schoolId,
              teacherMembershipId: membership.id,
              section: {
                academicYearId: selectedAcademicYearId,
              },
            },
            orderBy: [
              { section: { class: { displayOrder: 'asc' } } },
              { section: { class: { name: 'asc' } } },
              { section: { name: 'asc' } },
              { createdAt: 'asc' },
            ],
            select: {
              id: true,
              sectionId: true,
              subjectName: true,
              isClassTeacher: true,
              createdAt: true,
              section: {
                select: {
                  id: true,
                  name: true,
                  capacity: true,
                  academicYearId: true,
                  class: {
                    select: {
                      id: true,
                      name: true,
                      displayOrder: true,
                    },
                  },
                },
              },
            },
          })
        : [];

      const sectionIds = [...new Set(rawAssignments.map((a) => a.sectionId))];
      const enrollmentGroups =
        sectionIds.length > 0 && selectedAcademicYearId
          ? await tx.studentEnrollment.groupBy({
              by: ['sectionId'],
              where: {
                schoolId,
                academicYearId: selectedAcademicYearId,
                sectionId: { in: sectionIds },
                status: EnrollmentStatus.ACTIVE,
              },
              _count: { _all: true },
            })
          : [];

      const enrollmentCountBySection = new Map<string, number>();
      for (const group of enrollmentGroups) {
        enrollmentCountBySection.set(group.sectionId, group._count._all);
      }

      const assignments = rawAssignments.map((assignment) => ({
        id: assignment.id,
        sectionId: assignment.sectionId,
        sectionName: assignment.section.name,
        capacity: assignment.section.capacity,
        enrolledStudentCount:
          enrollmentCountBySection.get(assignment.sectionId) ?? 0,
        classId: assignment.section.class.id,
        className: assignment.section.class.name,
        academicYearId: assignment.section.academicYearId,
        subjectName: assignment.subjectName,
        isClassTeacher: assignment.isClassTeacher,
        createdAt: assignment.createdAt,
      }));

      const schoolMembership = tenant.memberships.find(
        (m) => m.schoolId === schoolId && m.role === MembershipRole.TEACHER,
      );

      return {
        school: {
          id: schoolId,
          name: schoolMembership?.schoolName ?? 'School',
          code: schoolMembership?.schoolCode ?? '',
        },
        academicYears,
        selectedAcademicYearId,
        summary: {
          assignedSectionsCount: sectionIds.length,
          totalAssignments: assignments.length,
          classTeacherCount: assignments.filter((a) => a.isClassTeacher).length,
          totalEnrolledStudents: sectionIds.reduce(
            (sum, sectionId) =>
              sum + (enrollmentCountBySection.get(sectionId) ?? 0),
            0,
          ),
        },
        assignments,
      };
    });
  }
}
