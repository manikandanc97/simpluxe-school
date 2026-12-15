import { ForbiddenException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import {
  MembershipRole,
  MembershipStatus,
  UserStatus,
} from '../../generated/prisma/enums.js';
import type { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { TeacherService } from './teacher.service.js';

const schoolId = '22222222-2222-4222-8222-222222222222';
const teacherUserId = '33333333-3333-4333-8333-333333333333';
const membershipId = '44444444-4444-4444-8444-444444444444';
const academicYearId = '55555555-5555-4555-8555-555555555555';
const sectionId = '66666666-6666-4666-8666-666666666666';
const classId = '77777777-7777-4777-8777-777777777777';
const assignmentId = '88888888-8888-4888-8888-888888888888';

const teacherTenant: TenantContext = {
  user: {
    id: teacherUserId,
    email: 'teacher@gmail.com',
    fullName: 'Anita Sharma',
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
      role: MembershipRole.TEACHER,
      status: MembershipStatus.ACTIVE,
    },
  ],
  activeSchoolId: schoolId,
  activeRoles: [MembershipRole.TEACHER],
};

describe('TeacherService', () => {
  it('returns assigned classes and sections for the selected academic year', async () => {
    const tx = {
      schoolMembership: {
        findFirst: vi.fn().mockResolvedValue({ id: membershipId }),
      },
      academicYear: {
        findMany: vi
          .fn()
          .mockResolvedValue([
            { id: academicYearId, name: '2026-2027', isCurrent: true },
          ]),
      },
      teacherSectionAssignment: {
        findMany: vi.fn().mockResolvedValue([
          {
            id: assignmentId,
            sectionId,
            subjectName: 'Mathematics',
            isClassTeacher: true,
            createdAt: new Date('2026-12-15T10:00:00Z'),
            section: {
              id: sectionId,
              name: 'A',
              capacity: 40,
              academicYearId,
              class: { id: classId, name: 'Grade 5', displayOrder: 5 },
            },
          },
        ]),
      },
      studentEnrollment: {
        groupBy: vi.fn().mockResolvedValue([
          { sectionId, _count: { _all: 28 } },
        ]),
      },
    };
    const service = new TeacherService({
      runInContext: async (_tenant: unknown, cb: any) => cb(tx),
    } as TenantContextService);

    const workspace = await service.getWorkspace(teacherTenant);

    expect(workspace.school.name).toBe('Demo School');
    expect(workspace.summary).toEqual({
      assignedSectionsCount: 1,
      totalAssignments: 1,
      classTeacherCount: 1,
      totalEnrolledStudents: 28,
    });
    expect(workspace.assignments[0]).toMatchObject({
      className: 'Grade 5',
      sectionName: 'A',
      subjectName: 'Mathematics',
      isClassTeacher: true,
      enrolledStudentCount: 28,
    });
  });

  it('blocks suspended teacher memberships and unauthorized roles', async () => {
    const tx = {
      schoolMembership: {
        findFirst: vi.fn().mockResolvedValue(null),
      },
    };
    const service = new TeacherService({
      runInContext: async (_tenant: unknown, cb: any) => cb(tx),
    } as TenantContextService);

    await expect(service.getWorkspace(teacherTenant)).rejects.toThrow(
      ForbiddenException,
    );

    await expect(
      service.getWorkspace({
        ...teacherTenant,
        activeRoles: [MembershipRole.PARENT],
      }),
    ).rejects.toThrow(ForbiddenException);
  });
});
