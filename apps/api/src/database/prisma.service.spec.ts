import { ForbiddenException } from '@nestjs/common';
import { validateDatabaseEnv } from './database.config.js';
import { PrismaService } from './prisma.service.js';

describe('database.config & PrismaService', () => {
  const validUserId = '11111111-1111-4111-8111-111111111111';
  const schoolAId = '22222222-2222-4222-8222-222222222222';
  const schoolBId = '33333333-3333-4333-8333-333333333333';

  describe('validateDatabaseEnv', () => {
    it('accepts a valid postgresql DATABASE_URL', () => {
      const env = {
        DATABASE_URL:
          'postgresql://app_backend.ref:secret@pooler.example.com:6543/postgres?pgbouncer=true',
      };
      expect(validateDatabaseEnv(env)).toEqual(env);
    });

    it('rejects missing, placeholder, or invalid DATABASE_URL without leaking secrets', () => {
      expect(() => validateDatabaseEnv({})).toThrow(
        'Missing required environment variable: DATABASE_URL',
      );
      expect(() =>
        validateDatabaseEnv({
          DATABASE_URL: 'postgresql://user:<password>@host:6543/postgres',
        }),
      ).toThrow(
        'Environment variable DATABASE_URL contains an unreplaced placeholder',
      );
      expect(() =>
        validateDatabaseEnv({ DATABASE_URL: 'mysql://host/db' }),
      ).toThrow(
        'Environment variable DATABASE_URL must use postgresql or postgres protocol',
      );
    });
  });

  describe('PrismaService transaction context', () => {
    function createTestPrismaService() {
      const service = new PrismaService({
        url: 'postgresql://app_backend:test@localhost:6543/postgres',
      });

      const calls: Array<{
        strings: TemplateStringsArray;
        values: unknown[];
        tx: Record<string, unknown>;
      }> = [];

      const transactionMock = vi.fn(
        async (fn: (tx: unknown) => Promise<unknown>) => {
          const tx = {
            $executeRaw: vi.fn(
              async (strings: TemplateStringsArray, ...values: unknown[]) => {
                calls.push({ strings, values, tx });
                return 1;
              },
            ),
            marker: Symbol('tx'),
          };
          return fn(tx);
        },
      );

      (service as unknown as { $transaction: typeof transactionMock }).$transaction =
        transactionMock;

      return { service, calls, transactionMock };
    }

    it('fails closed when requireTransactionClient is called without active context', () => {
      const { service } = createTestPrismaService();
      expect(() => service.requireTransactionClient()).toThrow(
        ForbiddenException,
      );
    });

    it('fails closed when context has invalid userId, invalid schoolId, or no school/super-admin', async () => {
      const { service, transactionMock } = createTestPrismaService();

      await expect(
        service.runInTenantTransaction(
          { userId: 'not-a-uuid', schoolId: schoolAId, isSuperAdmin: false },
          async () => 'ok',
        ),
      ).rejects.toThrow(ForbiddenException);

      await expect(
        service.runInTenantTransaction(
          { userId: validUserId, schoolId: 'bad-school', isSuperAdmin: false },
          async () => 'ok',
        ),
      ).rejects.toThrow(ForbiddenException);

      await expect(
        service.runInTenantTransaction(
          { userId: validUserId, schoolId: null, isSuperAdmin: false },
          async () => 'ok',
        ),
      ).rejects.toThrow(ForbiddenException);

      expect(transactionMock).not.toHaveBeenCalled();
    });

    it('sets transaction-local GUCs via parameterized set_config and shares the same tx client', async () => {
      const { service, calls } = createTestPrismaService();

      const result = await service.runInTenantTransaction(
        {
          userId: validUserId,
          schoolId: schoolAId,
          isSuperAdmin: false,
        },
        async (tx) => {
          const requiredTx = service.requireTransactionClient();
          expect(requiredTx).toBe(tx);
          expect(service.getCurrentDbContext()).toEqual({
            userId: validUserId,
            schoolId: schoolAId,
            isSuperAdmin: false,
          });
          return 'done';
        },
      );

      expect(result).toBe('done');
      expect(calls).toHaveLength(1);
      expect(calls[0].values).toEqual([validUserId, schoolAId, 'false']);
      const sqlText = calls[0].strings.join('?');
      expect(sqlText).toContain("set_config('app.current_user_id'");
      expect(sqlText).toContain("set_config('app.current_school_id'");
      expect(sqlText).toContain("set_config('app.is_super_admin'");
      expect(sqlText).toContain('true)');

      // Outside the transaction, requireTransactionClient must fail closed again.
      expect(() => service.requireTransactionClient()).toThrow(
        ForbiddenException,
      );
    });

    it('isolates concurrent transaction contexts across async boundaries', async () => {
      const { service } = createTestPrismaService();

      const [resA, resB] = await Promise.all([
        service.runInTenantTransaction(
          { userId: validUserId, schoolId: schoolAId, isSuperAdmin: false },
          async (txA) => {
            await new Promise((resolve) => setTimeout(resolve, 15));
            expect(service.requireTransactionClient()).toBe(txA);
            return service.getCurrentDbContext().schoolId;
          },
        ),
        service.runInTenantTransaction(
          { userId: validUserId, schoolId: schoolBId, isSuperAdmin: false },
          async (txB) => {
            await new Promise((resolve) => setTimeout(resolve, 5));
            expect(service.requireTransactionClient()).toBe(txB);
            return service.getCurrentDbContext().schoolId;
          },
        ),
      ]);

      expect(resA).toBe(schoolAId);
      expect(resB).toBe(schoolBId);
    });
  });
});
