import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import type { PrismaService } from '../database/prisma.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { AcademicYearsService } from './academic-years.service.js';

const schoolId = '22222222-2222-4222-8222-222222222222';
const otherSchoolId = '33333333-3333-4333-8333-333333333333';
const userId = '11111111-1111-4111-8111-111111111111';
const academicYearId = '44444444-4444-4444-8444-444444444444';
const now = new Date('2026-12-15T10:00:00Z');

const tenant: TenantContext = {
  user: {
    id: userId,
    email: 'admin@school.test',
    fullName: 'School Admin',
    status: 'ACTIVE',
    isPlatformSuperAdmin: false,
  },
  isSuperAdmin: false,
  memberships: [],
  activeSchoolId: schoolId,
  activeRoles: ['SCHOOL_ADMIN'],
};

function record(overrides: Record<string, unknown> = {}) {
  return {
    id: academicYearId,
    name: '2026-2027',
    startDate: new Date('2026-04-01T00:00:00Z'),
    endDate: new Date('2027-03-31T00:00:00Z'),
    isCurrent: false,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

function setup(overrides: Record<string, unknown> = {}) {
  const tx = {
    academicYear: {
      findMany: vi.fn().mockResolvedValue([]),
      findFirst: vi.fn().mockResolvedValue(null),
      create: vi.fn().mockResolvedValue(record()),
      update: vi.fn().mockResolvedValue(record()),
      updateMany: vi.fn().mockResolvedValue({ count: 1 }),
      delete: vi.fn().mockResolvedValue(record()),
    },
    section: { count: vi.fn().mockResolvedValue(0) },
    studentEnrollment: { count: vi.fn().mockResolvedValue(0) },
    auditLog: { create: vi.fn().mockResolvedValue({ id: 'audit-id' }) },
    ...overrides,
  };
  const runInTenantTransaction = vi.fn(
    async (
      context: unknown,
      fn: (transaction: typeof tx) => Promise<unknown>,
    ) => fn(tx),
  );
  const prisma = { runInTenantTransaction } as unknown as PrismaService;
  return {
    service: new AcademicYearsService(prisma),
    runInTenantTransaction,
    tx,
  };
}

describe('AcademicYearsService', () => {
  it('rejects users without the School Admin role', async () => {
    const { service, runInTenantTransaction } = setup();
    await expect(
      service.list({ ...tenant, activeRoles: ['TEACHER'] }),
    ).rejects.toThrow(ForbiddenException);
    expect(runInTenantTransaction).not.toHaveBeenCalled();
  });

  it('lists only records scoped to the active school with real summary data', async () => {
    const { service, runInTenantTransaction, tx } = setup();
    tx.academicYear.findMany.mockResolvedValue([
      record({ isCurrent: true }),
      record({ id: '55555555-5555-4555-8555-555555555555', name: '2025-2026' }),
    ]);

    const result = await service.list(tenant);

    expect(result.summary).toEqual({ total: 2, current: '2026-2027' });
    expect(tx.academicYear.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { schoolId } }),
    );
    expect(runInTenantTransaction).toHaveBeenCalledWith(
      { userId, schoolId, isSuperAdmin: false },
      expect.any(Function),
    );
  });

  it('creates an academic year and records an audit event', async () => {
    const { service, tx } = setup();

    const result = await service.create(tenant, {
      name: '2026-2027',
      startDate: '2026-04-01',
      endDate: '2027-03-31',
      isCurrent: false,
    });

    expect(result.name).toBe('2026-2027');
    expect(tx.academicYear.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ schoolId, name: '2026-2027' }),
      }),
    );
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          schoolId,
          actorUserId: userId,
          action: 'ACADEMIC_YEAR_CREATED',
          entityId: academicYearId,
        }),
      }),
    );
  });

  it('rejects invalid ranges, duplicate names, and overlapping periods', async () => {
    const invalid = setup();
    await expect(
      invalid.service.create(tenant, {
        name: 'Invalid',
        startDate: '2027-04-01',
        endDate: '2027-04-01',
      }),
    ).rejects.toThrow(BadRequestException);

    const duplicate = setup();
    duplicate.tx.academicYear.findFirst.mockResolvedValueOnce({
      id: academicYearId,
    });
    await expect(
      duplicate.service.create(tenant, {
        name: '2026-2027',
        startDate: '2026-04-01',
        endDate: '2027-03-31',
      }),
    ).rejects.toThrow('already exists');

    const overlap = setup();
    overlap.tx.academicYear.findFirst
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ id: academicYearId, name: '2026-2027' });
    await expect(
      overlap.service.create(tenant, {
        name: 'Second term',
        startDate: '2027-03-01',
        endDate: '2028-02-28',
      }),
    ).rejects.toThrow('overlap');
  });

  it('switches the current academic year atomically in the tenant transaction', async () => {
    const { service, tx } = setup();
    tx.academicYear.findFirst.mockResolvedValue(record());

    await service.setCurrent(tenant, academicYearId);

    expect(tx.academicYear.updateMany).toHaveBeenCalledWith({
      where: { schoolId, isCurrent: true },
      data: { isCurrent: false },
    });
    expect(tx.academicYear.update).toHaveBeenCalledWith({
      where: { schoolId_id: { schoolId, id: academicYearId } },
      data: { isCurrent: true },
    });
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ action: 'ACADEMIC_YEAR_SET_CURRENT' }),
      }),
    );
  });

  it('updates an academic year within the active school', async () => {
    const { service, tx } = setup();
    tx.academicYear.findFirst
      .mockResolvedValueOnce(record())
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(null);
    tx.academicYear.update.mockResolvedValue(record({ name: '2026 / 2027' }));

    const result = await service.update(tenant, academicYearId, {
      name: '2026 / 2027',
      startDate: '2026-04-01',
      endDate: '2027-03-31',
    });

    expect(result.name).toBe('2026 / 2027');
    expect(tx.academicYear.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { schoolId_id: { schoolId, id: academicYearId } },
      }),
    );
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ action: 'ACADEMIC_YEAR_UPDATED' }),
      }),
    );
  });

  it('prevents deletion when dependent records exist', async () => {
    const { service, tx } = setup();
    tx.academicYear.findFirst.mockResolvedValue(record());
    tx.section.count.mockResolvedValue(1);

    await expect(service.delete(tenant, academicYearId)).rejects.toThrow(
      ConflictException,
    );
    expect(tx.academicYear.delete).not.toHaveBeenCalled();
  });

  it('deletes an unreferenced academic year and audits the deletion', async () => {
    const { service, tx } = setup();
    tx.academicYear.findFirst.mockResolvedValue(record());

    await expect(service.delete(tenant, academicYearId)).resolves.toEqual({
      deleted: true,
      id: academicYearId,
    });
    expect(tx.academicYear.delete).toHaveBeenCalledWith({
      where: { schoolId_id: { schoolId, id: academicYearId } },
    });
    expect(tx.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ action: 'ACADEMIC_YEAR_DELETED' }),
      }),
    );
  });

  it('does not allow a record from another school to be addressed', async () => {
    const { service, tx } = setup();
    tx.academicYear.findFirst.mockImplementation(
      async ({ where }: { where: { schoolId: string } }) => {
        expect(where.schoolId).toBe(schoolId);
        return where.schoolId === otherSchoolId ? record() : null;
      },
    );

    await expect(
      service.update(tenant, academicYearId, { name: 'Cross-school attempt' }),
    ).rejects.toThrow(NotFoundException);
    expect(tx.academicYear.update).not.toHaveBeenCalled();
  });
});
