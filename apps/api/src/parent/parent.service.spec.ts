import { ForbiddenException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import {
  EnrollmentStatus,
  MembershipRole,
  MembershipStatus,
  ParentRelationship,
  StudentStatus,
  UserStatus,
} from '../../generated/prisma/enums.js';
import {
  createTestEncryptionService,
  mockEncryptedSchoolFields,
} from '../crypto/crypto-test.helpers.js';
import {
  buildStudentEncryptionData,
  encryptEnrollmentRollNumber,
} from '../crypto/encrypted-fields.helper.js';
import type { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { ParentService } from './parent.service.js';

const schoolId = '22222222-2222-4222-8222-222222222222';
const parentUserId = '33333333-3333-4333-8333-333333333333';
const membershipId = '44444444-4444-4444-8444-444444444444';
const studentId1 = '55555555-5555-4555-8555-555555555555';
const studentId2 = '66666666-6666-4666-8666-666666666666';
const enrollmentId1 = '77777777-7777-4777-8777-777777777777';

const parentTenant: TenantContext = {
  user: {
    id: parentUserId,
    email: 'parent@gmail.com',
    fullName: 'Priya Sharma',
    status: UserStatus.ACTIVE,
    isPlatformSuperAdmin: false,
  },
  isSuperAdmin: false,
  memberships: [
    {
      membershipId,
      schoolId,
      schoolName: 'Demo School',
      schoolCode: 'DEMO',
      role: MembershipRole.PARENT,
      status: MembershipStatus.ACTIVE,
    },
  ],
  activeSchoolId: schoolId,
  activeRoles: [MembershipRole.PARENT],
};

describe('ParentService', () => {
  it('returns only authorized linked children with decrypted details', async () => {
    const encryption = createTestEncryptionService();
    const encSchool = mockEncryptedSchoolFields(encryption, schoolId, {
      name: 'Demo School',
      code: 'DEMO',
      city: 'Bengaluru',
    });
    const encStudent1 = buildStudentEncryptionData(encryption, schoolId, studentId1, {
      admissionNo: 'ADM-101',
      firstName: 'Aarav',
      lastName: 'Sharma',
    });
    const encStudent2 = buildStudentEncryptionData(encryption, schoolId, studentId2, {
      admissionNo: 'ADM-102',
      firstName: 'Diya',
      lastName: 'Sharma',
    });

    const tx = {
      schoolMembership: {
        findFirst: vi.fn().mockResolvedValue({ id: membershipId }),
      },
      school: {
        findUnique: vi.fn().mockResolvedValue({
          id: schoolId,
          ...encSchool,
        }),
      },
      parentStudent: {
        findMany: vi.fn().mockResolvedValue([
          {
            id: 'link-1',
            studentId: studentId1,
            relationship: ParentRelationship.MOTHER,
            isPrimary: true,
            student: {
              id: studentId1,
              ...encStudent1,
              status: StudentStatus.ACTIVE,
              enrollments: [
                {
                  id: enrollmentId1,
                  rollNumberEncrypted: encryptEnrollmentRollNumber(
                    encryption,
                    schoolId,
                    enrollmentId1,
                    '12',
                  ),
                  status: EnrollmentStatus.ACTIVE,
                  academicYear: {
                    id: 'ay-1',
                    name: '2026-2027',
                    isCurrent: true,
                  },
                  section: {
                    name: 'A',
                    class: { name: 'Grade 5' },
                  },
                },
              ],
            },
          },
          {
            id: 'link-2',
            studentId: studentId2,
            relationship: ParentRelationship.MOTHER,
            isPrimary: false,
            student: {
              id: studentId2,
              ...encStudent2,
              status: StudentStatus.ACTIVE,
              enrollments: [],
            },
          },
        ]),
      },
    };

    const service = new ParentService(
      { runInContext: async (_t: unknown, cb: (c: unknown) => unknown) => cb(tx) } as TenantContextService,
      encryption,
    );

    const workspace = await service.getWorkspace(parentTenant);

    expect(workspace.school).toEqual({
      id: schoolId,
      name: 'Demo School',
      code: 'DEMO',
    });
    expect(workspace.children).toHaveLength(2);
    expect(workspace.children[0]).toMatchObject({
      studentId: studentId1,
      admissionNo: 'ADM-101',
      fullName: 'Aarav Sharma',
      relationship: ParentRelationship.MOTHER,
      isPrimary: true,
      currentEnrollment: {
        academicYearName: '2026-2027',
        className: 'Grade 5',
        sectionName: 'A',
        rollNumber: '12',
      },
    });
    expect(workspace.children[1]).toMatchObject({
      studentId: studentId2,
      fullName: 'Diya Sharma',
      currentEnrollment: null,
    });
    expect(tx.parentStudent.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { schoolId, parentMembershipId: membershipId },
      }),
    );
  });

  it('revokes access when parent membership is deactivated or role is missing', async () => {
    const encryption = createTestEncryptionService();
    const tx = {
      schoolMembership: {
        findFirst: vi.fn().mockResolvedValue(null),
      },
    };
    const service = new ParentService(
      { runInContext: async (_t: unknown, cb: (c: unknown) => unknown) => cb(tx) } as TenantContextService,
      encryption,
    );

    await expect(service.getWorkspace(parentTenant)).rejects.toBeInstanceOf(
      ForbiddenException,
    );

    await expect(
      service.getWorkspace({
        ...parentTenant,
        activeRoles: [MembershipRole.TEACHER],
      }),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });
});
