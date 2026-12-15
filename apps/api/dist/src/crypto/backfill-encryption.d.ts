import type { PrismaClient } from '../../generated/prisma/client.js';
import type { EncryptionService } from './encryption.service.js';
export interface KeyRotationOptions {
    batchSize?: number;
    dryRun?: boolean;
}
export interface KeyRotationTableStats {
    scanned: number;
    rotated: number;
    skippedCurrentVersion: number;
}
export interface KeyRotationSummary {
    schools: KeyRotationTableStats;
    users: KeyRotationTableStats;
    schoolMemberships: KeyRotationTableStats;
    students: KeyRotationTableStats;
    studentEnrollments: KeyRotationTableStats;
}
export declare function rotateEncryptionKeys(prisma: PrismaClient, encryption: EncryptionService, options?: KeyRotationOptions): Promise<KeyRotationSummary>;
