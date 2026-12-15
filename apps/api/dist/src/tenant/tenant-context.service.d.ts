import type { Prisma } from '../../generated/prisma/client.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { PrismaService } from '../database/prisma.service.js';
import type { TenantContext } from './tenant.types.js';
export declare class TenantContextService {
    private readonly prisma;
    private readonly encryptionService;
    constructor(prisma: PrismaService, encryptionService: EncryptionService);
    resolveTenantContext(userId: string, requestedSchoolId?: string | null): Promise<TenantContext>;
    runInContext<T>(tenant: TenantContext, fn: (tx: Prisma.TransactionClient) => Promise<T>): Promise<T>;
}
