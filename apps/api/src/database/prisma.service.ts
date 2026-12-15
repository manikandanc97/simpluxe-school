import { AsyncLocalStorage } from 'node:async_hooks';
import {
  ForbiddenException,
  Inject,
  Injectable,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { Prisma, PrismaClient } from '../../generated/prisma/client.js';
import { DATABASE_CONFIG, type DatabaseConfig } from './database.config.js';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface DbSessionContext {
  userId: string;
  schoolId?: string | null;
  isSuperAdmin: boolean;
  /**
   * True only during pre-tenant identity/membership resolution in TenantContextService,
   * where app.current_user_id is set but schoolId is not yet selected.
   */
  allowPreTenantLookup?: boolean;
}

interface ActiveDbTransaction {
  tx: Prisma.TransactionClient;
  context: DbSessionContext;
}

export function isValidUuid(value: unknown): value is string {
  return typeof value === 'string' && UUID_REGEX.test(value);
}

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly transactionStorage =
    new AsyncLocalStorage<ActiveDbTransaction>();

  constructor(
    @Inject(DATABASE_CONFIG)
    config: DatabaseConfig,
  ) {
    // Strictly use restricted DATABASE_URL (app_backend, NOBYPASSRLS); never DIRECT_URL.
    const adapter = new PrismaPg({ connectionString: config.url });
    super({ adapter });
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }

  async runInTenantTransaction<T>(
    context: DbSessionContext,
    fn: (tx: Prisma.TransactionClient) => Promise<T>,
  ): Promise<T> {
    this.assertValidContext(context);

    return this.$transaction(async (tx) => {
      const normalizedSchoolId = context.schoolId ?? '';
      const normalizedSuperAdmin = context.isSuperAdmin ? 'true' : 'false';

      await tx.$executeRaw`
        SELECT
          set_config('app.current_user_id', ${context.userId}, true),
          set_config('app.current_school_id', ${normalizedSchoolId}, true),
          set_config('app.is_super_admin', ${normalizedSuperAdmin}, true)
      `;

      return this.transactionStorage.run({ tx, context }, () => fn(tx));
    });
  }

  requireTransactionClient(): Prisma.TransactionClient {
    const store = this.transactionStorage.getStore();
    if (!store || !isValidUuid(store.context.userId)) {
      throw new ForbiddenException(
        'Protected database query requires an active tenant transaction context',
      );
    }

    if (
      !store.context.allowPreTenantLookup &&
      !store.context.isSuperAdmin &&
      !isValidUuid(store.context.schoolId)
    ) {
      throw new ForbiddenException(
        'Protected database query requires a valid school or super-admin context',
      );
    }

    return store.tx;
  }

  getCurrentDbContext(): DbSessionContext {
    const store = this.transactionStorage.getStore();
    if (!store) {
      throw new ForbiddenException(
        'No active database tenant transaction context',
      );
    }

    return store.context;
  }

  private assertValidContext(context: DbSessionContext): void {
    if (!isValidUuid(context.userId)) {
      throw new ForbiddenException('Invalid user context for database transaction');
    }

    if (
      context.schoolId !== undefined &&
      context.schoolId !== null &&
      !isValidUuid(context.schoolId)
    ) {
      throw new ForbiddenException(
        'Invalid school context for database transaction',
      );
    }

    if (
      !context.allowPreTenantLookup &&
      !context.isSuperAdmin &&
      !isValidUuid(context.schoolId)
    ) {
      throw new ForbiddenException(
        'Database transaction requires a valid school or super-admin context',
      );
    }
  }
}
