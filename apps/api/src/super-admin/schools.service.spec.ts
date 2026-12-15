import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { Prisma } from '../../generated/prisma/client.js';
import { SchoolStatus } from '../../generated/prisma/enums.js';
import {
  createTestEncryptionService,
  mockEncryptedSchoolFields,
} from '../crypto/crypto-test.helpers.js';
import type { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { SchoolsService } from './schools.service.js';

const SUPER_ADMIN_TENANT: TenantContext = {
  user: {
    id: '11111111-1111-4111-8111-111111111111',
    email: 'superadmin@simpluxe.edu',
    fullName: 'Platform Super Admin',
    status: 'ACTIVE',
    isPlatformSuperAdmin: true,
  },
  isSuperAdmin: true,
  memberships: [],
  activeSchoolId: null,
  activeRoles: [],
};

const NON_SUPER_ADMIN_TENANT: TenantContext = {
  ...SUPER_ADMIN_TENANT,
  user: {
    ...SUPER_ADMIN_TENANT.user,
    isPlatformSuperAdmin: false,
  },
  isSuperAdmin: false,
};

const testEncryption = createTestEncryptionService();

function createServiceWithTx(tx: Record<string, unknown>) {
  const tenantContextService = {
    runInContext: vi.fn(
      async (
        _tenant: TenantContext,
        fn: (txClient: unknown) => Promise<unknown>,
      ) => fn(tx),
    ),
  } as unknown as TenantContextService;

  const service = new SchoolsService(tenantContextService, testEncryption);
  return { service, tenantContextService, encryptionService: testEncryption };
}

describe('SchoolsService', () => {
  it('rejects non-super-admin users on all operations', async () => {
    const { service } = createServiceWithTx({});

    await expect(
      service.listSchools(NON_SUPER_ADMIN_TENANT, { page: 1, pageSize: 5 }),
    ).rejects.toThrow(ForbiddenException);
    await expect(
      service.getSchoolById(
        NON_SUPER_ADMIN_TENANT,
        '22222222-2222-4222-8222-222222222222',
      ),
    ).rejects.toThrow(ForbiddenException);
    await expect(
      service.createSchool(NON_SUPER_ADMIN_TENANT, {
        name: 'Test School',
        code: 'TST-01',
        city: 'Coimbatore',
      }),
    ).rejects.toThrow(ForbiddenException);
    await expect(
      service.updateSchool(
        NON_SUPER_ADMIN_TENANT,
        '22222222-2222-4222-8222-222222222222',
        { name: 'Updated' },
      ),
    ).rejects.toThrow(ForbiddenException);
    await expect(
      service.updateSchoolStatus(
        NON_SUPER_ADMIN_TENANT,
        '22222222-2222-4222-8222-222222222222',
        { status: SchoolStatus.SUSPENDED },
      ),
    ).rejects.toThrow(ForbiddenException);
    await expect(
      service.archiveOrDeleteSchool(
        NON_SUPER_ADMIN_TENANT,
        '22222222-2222-4222-8222-222222222222',
      ),
    ).rejects.toThrow(ForbiddenException);
  });

  it('lists schools with blind-index search, status filter, pagination, and decrypted fields', async () => {
    const now = new Date('2026-12-14T10:00:00Z');
    const schoolId = '22222222-2222-4222-8222-222222222222';
    const tx = {
      school: {
        count: vi
          .fn()
          .mockResolvedValueOnce(12)
          .mockResolvedValueOnce(9)
          .mockResolvedValueOnce(1),
        findMany: vi.fn().mockResolvedValue([
          {
            id: schoolId,
            ...mockEncryptedSchoolFields(testEncryption, schoolId, {
              name: 'Alpha School',
              code: 'ALP-01',
              city: 'Chennai',
              email: 'office@alpha.edu',
              phone: '+91 44 1234 5678',
              address: '10 Anna Salai',
            }),
            timezone: 'Asia/Kolkata',
            status: SchoolStatus.ACTIVE,
            createdAt: now,
            updatedAt: now,
            _count: { students: 42 },
          },
        ]),
      },
    };

    const { service } = createServiceWithTx(tx);
    const result = await service.listSchools(SUPER_ADMIN_TENANT, {
      search: 'ALP-01',
      status: SchoolStatus.ACTIVE,
      page: 1,
      pageSize: 5,
    });

    expect(result.summary).toEqual({ total: 12, active: 9, inactive: 3 });
    expect(result.pagination).toEqual({
      page: 1,
      pageSize: 5,
      totalItems: 1,
      totalPages: 1,
    });
    expect(result.items).toHaveLength(1);
    expect(result.items[0].name).toBe('Alpha School');
    expect(result.items[0].code).toBe('ALP-01');
    expect(result.items[0].studentCount).toBe(42);
    expect(tx.school.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        skip: 0,
        take: 5,
        where: expect.objectContaining({
          status: SchoolStatus.ACTIVE,
          OR: expect.any(Array),
        }),
      }),
    );
  });

  it('creates a school with encrypted fields, blind index, and sanitized audit log', async () => {
    const now = new Date('2026-12-14T10:00:00Z');
    const tx = {
      school: {
        findUnique: vi.fn().mockResolvedValue(null),
        create: vi.fn().mockImplementation(async ({ data }: { data: { id: string } }) => ({
          id: data.id,
          timezone: 'Asia/Kolkata',
          status: SchoolStatus.ACTIVE,
          createdAt: now,
          updatedAt: now,
        })),
      },
      auditLog: {
        create: vi.fn().mockResolvedValue({ id: 'audit-1' }),
      },
    };

    const { service, encryptionService } = createServiceWithTx(tx);
    const result = await service.createSchool(SUPER_ADMIN_TENANT, {
      name: 'Beta Academy',
      code: 'BTA-01',
      city: 'Madurai',
      email: 'office@beta.edu',
    });

    expect(result.name).toBe('Beta Academy');
    expect(result.code).toBe('BTA-01');
    expect(result.email).toBe('office@beta.edu');
    expect(result.timezone).toBe('Asia/Kolkata');
    expect(result.studentCount).toBe(0);

    const createCall = tx.school.create.mock.calls[0][0] as {
      data: Record<string, unknown>;
    };
    expect(createCall.data).not.toHaveProperty('name');
    expect(createCall.data).not.toHaveProperty('code');
    expect(createCall.data).not.toHaveProperty('email');
    expect(String(createCall.data.nameEncrypted)).toMatch(/^enc:v1:/);
    expect(String(createCall.data.codeEncrypted)).toMatch(/^enc:v1:/);
    expect(String(createCall.data.emailEncrypted)).toMatch(/^enc:v1:/);
    expect(createCall.data.codeHash).toBe(
      encryptionService.computeBlindIndex('BTA-01', {
        tenantId: 'platform',
        entity: 'school',
        field: 'code',
        normalization: 'code',
      }),
    );

    const auditCall = tx.auditLog.create.mock.calls[0][0] as {
      data: { metadata: Record<string, unknown> };
    };
    expect(auditCall.data.metadata).toEqual({
      timezone: 'Asia/Kolkata',
      status: SchoolStatus.ACTIVE,
      encrypted: true,
    });
  });

  it('rejects duplicate school code on create with ConflictException', async () => {
    const tx = {
      school: {
        findUnique: vi.fn().mockResolvedValue({ id: 'existing-id' }),
      },
    };

    const { service } = createServiceWithTx(tx);
    await expect(
      service.createSchool(SUPER_ADMIN_TENANT, {
        name: 'Duplicate School',
        code: 'DUP-01',
        city: 'Coimbatore',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('maps Prisma P2002 unique constraint violation to ConflictException on create', async () => {
    const tx = {
      school: {
        findUnique: vi.fn().mockResolvedValue(null),
        create: vi.fn().mockRejectedValue(
          new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
            code: 'P2002',
            clientVersion: '7.10.1',
          }),
        ),
      },
    };

    const { service } = createServiceWithTx(tx);
    await expect(
      service.createSchool(SUPER_ADMIN_TENANT, {
        name: 'Race School',
        code: 'RCE-01',
        city: 'Coimbatore',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('retrieves school details with real metrics and administrators, or throws NotFoundException', async () => {
    const now = new Date('2026-12-14T10:00:00Z');
    const schoolId = '44444444-4444-4444-8444-444444444444';
    const tx = {
      school: {
        findUnique: vi
          .fn()
          .mockResolvedValueOnce({
            id: schoolId,
            ...mockEncryptedSchoolFields(testEncryption, schoolId, {
              name: 'Gamma School',
              code: 'GAM-01',
              city: 'Salem',
            }),
            timezone: 'Asia/Kolkata',
            status: SchoolStatus.ACTIVE,
            createdAt: now,
            updatedAt: now,
            academicYears: [],
            _count: { students: 0, classes: 0, sections: 0 },
            memberships: [],
          })
          .mockResolvedValueOnce(null),
      },
      schoolMembership: {
        count: vi.fn().mockResolvedValue(0),
      },
    };

    const { service } = createServiceWithTx(tx);
    const details = await service.getSchoolById(SUPER_ADMIN_TENANT, schoolId);
    expect(details.name).toBe('Gamma School');
    expect(details.code).toBe('GAM-01');
    expect(details.currentAcademicYear).toBeNull();
    expect(details.metrics).toEqual({
      students: 0,
      teachers: 0,
      classes: 0,
      sections: 0,
    });
    expect(details.administrators).toEqual([]);

    await expect(
      service.getSchoolById(
        SUPER_ADMIN_TENANT,
        '55555555-5555-4555-8555-555555555555',
      ),
    ).rejects.toThrow(NotFoundException);
  });

  it('updates school details with encrypted values and records a sanitized audit log', async () => {
    const now = new Date('2026-12-14T10:00:00Z');
    const schoolId = '44444444-4444-4444-8444-444444444444';
    const tx = {
      school: {
        findUnique: vi.fn().mockResolvedValue({
          id: schoolId,
          ...mockEncryptedSchoolFields(testEncryption, schoolId, {
            name: 'Old Name',
            code: 'OLD-01',
            city: 'Erode',
          }),
          timezone: 'Asia/Kolkata',
          status: SchoolStatus.ACTIVE,
        }),
        findFirst: vi.fn().mockResolvedValue(null),
        update: vi.fn().mockResolvedValue({
          id: schoolId,
          ...mockEncryptedSchoolFields(testEncryption, schoolId, {
            name: 'New Name',
            code: 'NEW-01',
            city: 'Erode',
            email: 'info@new.edu',
          }),
          timezone: 'Asia/Kolkata',
          status: SchoolStatus.ACTIVE,
          createdAt: now,
          updatedAt: now,
          _count: { students: 0 },
        }),
      },
      auditLog: {
        create: vi.fn().mockResolvedValue({ id: 'audit-2' }),
      },
    };

    const { service } = createServiceWithTx(tx);
    const updated = await service.updateSchool(SUPER_ADMIN_TENANT, schoolId, {
      name: 'New Name',
      code: 'NEW-01',
      email: 'info@new.edu',
    });

    expect(updated.name).toBe('New Name');
    expect(updated.code).toBe('NEW-01');
    expect(updated.email).toBe('info@new.edu');
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'SCHOOL_UPDATED',
          entityId: schoolId,
          metadata: {
            changedFields: ['name', 'code', 'email'],
            encrypted: true,
          },
        }),
      }),
    );
  });

  it('rejects empty update payloads with BadRequestException', async () => {
    const { service } = createServiceWithTx({});
    await expect(
      service.updateSchool(
        SUPER_ADMIN_TENANT,
        '44444444-4444-4444-8444-444444444444',
        {},
      ),
    ).rejects.toThrow(BadRequestException);
  });

  it('updates school status and records an audit log', async () => {
    const now = new Date('2026-12-14T10:00:00Z');
    const schoolId = '44444444-4444-4444-8444-444444444444';
    const encryptedFields = mockEncryptedSchoolFields(testEncryption, schoolId, {
      name: 'Gamma School',
      code: 'GAM-01',
      city: 'Salem',
    });
    const tx = {
      school: {
        findUnique: vi.fn().mockResolvedValue({
          id: schoolId,
          ...encryptedFields,
          timezone: 'Asia/Kolkata',
          status: SchoolStatus.ACTIVE,
          createdAt: now,
          updatedAt: now,
          _count: { students: 5 },
        }),
        update: vi.fn().mockResolvedValue({
          id: schoolId,
          ...encryptedFields,
          timezone: 'Asia/Kolkata',
          status: SchoolStatus.SUSPENDED,
          createdAt: now,
          updatedAt: now,
          _count: { students: 5 },
        }),
      },
      auditLog: {
        create: vi.fn().mockResolvedValue({ id: 'audit-3' }),
      },
    };

    const { service } = createServiceWithTx(tx);
    const updated = await service.updateSchoolStatus(
      SUPER_ADMIN_TENANT,
      schoolId,
      { status: SchoolStatus.SUSPENDED },
    );

    expect(updated.status).toBe(SchoolStatus.SUSPENDED);
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'SCHOOL_STATUS_UPDATED',
          metadata: {
            previousStatus: SchoolStatus.ACTIVE,
            newStatus: SchoolStatus.SUSPENDED,
          },
        }),
      }),
    );
  });

  it('safely archives instead of deleting when dependent records exist', async () => {
    const schoolId = '44444444-4444-4444-8444-444444444444';
    const tx = {
      school: {
        findUnique: vi.fn().mockResolvedValue({
          id: schoolId,
          ...mockEncryptedSchoolFields(testEncryption, schoolId, {
            name: 'Dependent School',
            code: 'DEP-01',
            city: 'Chennai',
          }),
          status: SchoolStatus.ACTIVE,
          _count: {
            memberships: 1,
            academicYears: 0,
            classes: 0,
            sections: 0,
            students: 0,
            studentEnrollments: 0,
            parentStudents: 0,
            teacherSectionAssignments: 0,
            auditLogs: 1,
          },
        }),
        update: vi.fn().mockResolvedValue({
          id: schoolId,
          status: SchoolStatus.ARCHIVED,
        }),
        delete: vi.fn(),
      },
      auditLog: {
        create: vi.fn().mockResolvedValue({ id: 'audit-4' }),
      },
    };

    const { service } = createServiceWithTx(tx);
    const result = await service.archiveOrDeleteSchool(
      SUPER_ADMIN_TENANT,
      schoolId,
    );

    expect(result.action).toBe('ARCHIVED');
    expect(result.school.status).toBe(SchoolStatus.ARCHIVED);
    expect(tx.school.delete).not.toHaveBeenCalled();
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          action: 'SCHOOL_ARCHIVED',
        }),
      }),
    );
  });

  it('deletes school only when zero dependent records exist', async () => {
    const schoolId = '44444444-4444-4444-8444-444444444444';
    const tx = {
      school: {
        findUnique: vi.fn().mockResolvedValue({
          id: schoolId,
          ...mockEncryptedSchoolFields(testEncryption, schoolId, {
            name: 'Empty School',
            code: 'EMP-01',
            city: 'Chennai',
          }),
          status: SchoolStatus.ACTIVE,
          _count: {
            memberships: 0,
            academicYears: 0,
            classes: 0,
            sections: 0,
            students: 0,
            studentEnrollments: 0,
            parentStudents: 0,
            teacherSectionAssignments: 0,
            auditLogs: 0,
          },
        }),
        delete: vi.fn().mockResolvedValue({ id: schoolId }),
      },
      auditLog: {
        create: vi.fn().mockResolvedValue({ id: 'audit-5' }),
      },
    };

    const { service } = createServiceWithTx(tx);
    const result = await service.archiveOrDeleteSchool(
      SUPER_ADMIN_TENANT,
      schoolId,
    );

    expect(result.action).toBe('DELETED');
    expect(tx.school.delete).toHaveBeenCalledWith({ where: { id: schoolId } });
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          schoolId: null,
          action: 'SCHOOL_DELETED',
        }),
      }),
    );
  });
});
