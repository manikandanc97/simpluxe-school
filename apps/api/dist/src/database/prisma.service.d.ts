import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Prisma, PrismaClient } from '../../generated/prisma/client.js';
import { type DatabaseConfig } from './database.config.js';
export interface DbSessionContext {
    userId: string;
    schoolId?: string | null;
    isSuperAdmin: boolean;
    allowPreTenantLookup?: boolean;
}
export declare function isValidUuid(value: unknown): value is string;
export declare class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    private readonly transactionStorage;
    constructor(config: DatabaseConfig);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
    runInTenantTransaction<T>(context: DbSessionContext, fn: (tx: Prisma.TransactionClient) => Promise<T>): Promise<T>;
    requireTransactionClient(): Prisma.TransactionClient;
    getCurrentDbContext(): DbSessionContext;
    private assertValidContext;
}
