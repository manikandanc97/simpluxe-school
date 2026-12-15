import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import {
  EnrollmentStatus,
  MembershipRole,
  MembershipStatus,
  ParentRelationship,
  StudentStatus,
} from '../../generated/prisma/enums.js';
import {
  decryptEnrollmentRollNumber,
  decryptSchoolFields,
  decryptStudentFields,
} from '../crypto/encrypted-fields.helper.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';

export interface ParentChildEnrollment {
  id: string;
  academicYearId: string;
  academicYearName: string;
  academicYearIsCurrent: boolean;
  className: string;
  sectionName: string;
  rollNumber: string | null;
  status: EnrollmentStatus;
}

export interface ParentChildItem {
  linkId: string;
  studentId: string;
  admissionNo: string;
  firstName: string;
  lastName: string;
  fullName: string;
  status: StudentStatus;
  relationship: ParentRelationship;
  isPrimary: boolean;
  currentEnrollment: ParentChildEnrollment | null;
}

export interface ParentWorkspaceResponse {
  school: {
    id: string;
    name: string;
    code: string;
  };
  children: ParentChildItem[];
}

@Injectable()
export class ParentService {
  constructor(
    private readonly tenantContextService: TenantContextService,
    private readonly encryptionService: EncryptionService,
  ) {}

  private assertParent(tenant: TenantContext): string {
    if (
      tenant.isSuperAdmin ||
      !tenant.activeSchoolId ||
      !tenant.activeRoles.includes(MembershipRole.PARENT)
    ) {
      throw new ForbiddenException('Parent access required');
    }
    return tenant.activeSchoolId;
  }

  async getWorkspace(tenant: TenantContext): Promise<ParentWorkspaceResponse> {
    const schoolId = this.assertParent(tenant);

    return this.tenantContextService.runInContext(tenant, async (tx) => {
      const membership = await tx.schoolMembership.findFirst({
        where: {
          schoolId,
          userId: tenant.user.id,
          role: MembershipRole.PARENT,
          status: MembershipStatus.ACTIVE,
        },
        select: { id: true },
      });

      if (!membership) {
        throw new ForbiddenException(
          'Your parent membership is not active for this school.',
        );
      }

      const schoolRow = await tx.school.findUnique({
        where: { id: schoolId },
        select: {
          id: true,
          nameEncrypted: true,
          codeEncrypted: true,
          cityEncrypted: true,
        },
      });

      if (!schoolRow) {
        throw new NotFoundException('School not found.');
      }

      const schoolDecrypted = decryptSchoolFields(
        this.encryptionService,
        schoolRow,
      );

      const links = await tx.parentStudent.findMany({
        where: {
          schoolId,
          parentMembershipId: membership.id,
        },
        orderBy: [{ isPrimary: 'desc' }, { createdAt: 'asc' }],
        select: {
          id: true,
          studentId: true,
          relationship: true,
          isPrimary: true,
          student: {
            select: {
              id: true,
              admissionNoEncrypted: true,
              firstNameEncrypted: true,
              lastNameEncrypted: true,
              status: true,
              enrollments: {
                where: { status: EnrollmentStatus.ACTIVE },
                orderBy: [
                  { academicYear: { isCurrent: 'desc' } },
                  { createdAt: 'desc' },
                ],
                take: 1,
                select: {
                  id: true,
                  rollNumberEncrypted: true,
                  status: true,
                  academicYear: {
                    select: {
                      id: true,
                      name: true,
                      isCurrent: true,
                    },
                  },
                  section: {
                    select: {
                      name: true,
                      class: {
                        select: {
                          name: true,
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      });

      const children: ParentChildItem[] = links.map((link) => {
        const studentDecrypted = decryptStudentFields(this.encryptionService, {
          ...link.student,
          schoolId,
        });
        const enrollment = link.student.enrollments[0] ?? null;

        return {
          linkId: link.id,
          studentId: link.studentId,
          admissionNo: studentDecrypted.admissionNo,
          firstName: studentDecrypted.firstName,
          lastName: studentDecrypted.lastName,
          fullName: `${studentDecrypted.firstName} ${studentDecrypted.lastName}`.trim(),
          status: link.student.status,
          relationship: link.relationship,
          isPrimary: link.isPrimary,
          currentEnrollment: enrollment
            ? {
                id: enrollment.id,
                academicYearId: enrollment.academicYear.id,
                academicYearName: enrollment.academicYear.name,
                academicYearIsCurrent: enrollment.academicYear.isCurrent,
                className: enrollment.section.class.name,
                sectionName: enrollment.section.name,
                rollNumber: decryptEnrollmentRollNumber(
                  this.encryptionService,
                  schoolId,
                  enrollment.id,
                  enrollment.rollNumberEncrypted,
                ),
                status: enrollment.status,
              }
            : null,
        };
      });

      return {
        school: {
          id: schoolRow.id,
          name: schoolDecrypted.name,
          code: schoolDecrypted.code,
        },
        children,
      };
    });
  }
}
