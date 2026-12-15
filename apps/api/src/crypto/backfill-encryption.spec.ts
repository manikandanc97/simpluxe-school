import { randomBytes } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import type { PrismaClient } from '../../generated/prisma/client.js';
import { rotateEncryptionKeys } from './backfill-encryption.js';
import { EncryptionService } from './encryption.service.js';

describe('rotateEncryptionKeys', () => {
  it('rotates older v1 ciphertexts to v2 and skips rows already on v2', async () => {
    const keyV1 = randomBytes(32);
    const keyV2 = randomBytes(32);
    const bidxV1 = randomBytes(32);

    const v1Enc = new EncryptionService({
      currentEncryptionKeyVersion: 'v1',
      encryptionKeys: new Map([['v1', keyV1]]),
      currentBlindIndexKeyVersion: 'v1',
      blindIndexKeys: new Map([['v1', bidxV1]]),
    });

    const v2Enc = new EncryptionService({
      currentEncryptionKeyVersion: 'v2',
      encryptionKeys: new Map([
        ['v1', keyV1],
        ['v2', keyV2],
      ]),
      currentBlindIndexKeyVersion: 'v1',
      blindIndexKeys: new Map([['v1', bidxV1]]),
    });

    const schoolId = '11111111-1111-4111-8111-111111111111';
    const userId = '22222222-2222-4222-8222-222222222222';
    const studentId = '33333333-3333-4333-8333-333333333333';

    const userUpdate = vi.fn().mockResolvedValue({});
    const studentUpdate = vi.fn().mockResolvedValue({});

    const mockPrisma = {
      school: {
        findMany: vi
          .fn()
          .mockResolvedValueOnce([
            {
              id: schoolId,
              nameEncrypted: v2Enc.encrypt('Already V2', {
                tenantId: schoolId,
                entity: 'school',
                recordId: schoolId,
                field: 'name',
              }),
              codeEncrypted: v2Enc.encrypt('V2-01', {
                tenantId: schoolId,
                entity: 'school',
                recordId: schoolId,
                field: 'code',
              }),
              cityEncrypted: v2Enc.encrypt('Chennai', {
                tenantId: schoolId,
                entity: 'school',
                recordId: schoolId,
                field: 'city',
              }),
              emailEncrypted: null,
              phoneEncrypted: null,
              addressEncrypted: null,
            },
          ])
          .mockResolvedValueOnce([]),
        update: vi.fn(),
      },
      user: {
        findMany: vi
          .fn()
          .mockResolvedValueOnce([
            {
              id: userId,
              emailEncrypted: v1Enc.encrypt('admin@school.edu', {
                tenantId: 'platform',
                entity: 'user',
                recordId: userId,
                field: 'email',
              }),
              fullNameEncrypted: v1Enc.encrypt('Super Admin', {
                tenantId: 'platform',
                entity: 'user',
                recordId: userId,
                field: 'fullName',
              }),
              phoneEncrypted: null,
            },
          ])
          .mockResolvedValueOnce([]),
        update: userUpdate,
      },
      student: {
        findMany: vi
          .fn()
          .mockResolvedValueOnce([
            {
              id: studentId,
              schoolId,
              admissionNoEncrypted: v1Enc.encrypt('ADM-01', {
                tenantId: schoolId,
                entity: 'student',
                recordId: studentId,
                field: 'admissionNo',
              }),
              firstNameEncrypted: v1Enc.encrypt('Ananya', {
                tenantId: schoolId,
                entity: 'student',
                recordId: studentId,
                field: 'firstName',
              }),
              lastNameEncrypted: v1Enc.encrypt('Verma', {
                tenantId: schoolId,
                entity: 'student',
                recordId: studentId,
                field: 'lastName',
              }),
              dateOfBirthEncrypted: v1Enc.encrypt('2015-05-12', {
                tenantId: schoolId,
                entity: 'student',
                recordId: studentId,
                field: 'dateOfBirth',
              }),
            },
          ])
          .mockResolvedValueOnce([]),
        update: studentUpdate,
      },
      studentEnrollment: {
        findMany: vi.fn().mockResolvedValueOnce([]),
        update: vi.fn(),
      },
      schoolMembership: {
        findMany: vi
          .fn()
          .mockResolvedValueOnce([
            {
              id: '44444444-4444-4444-8444-444444444444',
              schoolId,
              employeeIdEncrypted: v1Enc.encrypt('EMP-001', {
                tenantId: schoolId,
                entity: 'school_membership',
                recordId: '44444444-4444-4444-8444-444444444444',
                field: 'employeeId',
              }),
            },
          ])
          .mockResolvedValueOnce([]),
        update: vi.fn().mockResolvedValue({}),
      },
    } as unknown as PrismaClient;

    const summary = await rotateEncryptionKeys(mockPrisma, v2Enc, {
      batchSize: 50,
    });

    expect(summary.schools).toEqual({
      scanned: 1,
      rotated: 0,
      skippedCurrentVersion: 1,
    });
    expect(summary.users.rotated).toBe(1);
    expect(summary.students.rotated).toBe(1);
    expect(summary.schoolMemberships.rotated).toBe(1);

    const rotatedUser = userUpdate.mock.calls[0][0].data as Record<string, string>;
    expect(rotatedUser.emailEncrypted.startsWith('enc:v2:')).toBe(true);
    expect(
      v2Enc.decrypt(rotatedUser.emailEncrypted, {
        tenantId: 'platform',
        entity: 'user',
        recordId: userId,
        field: 'email',
      }),
    ).toBe('admin@school.edu');
  });
});
