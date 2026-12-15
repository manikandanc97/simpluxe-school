import { type SupabaseClient } from '@supabase/supabase-js';
import { PrismaClient } from '../../generated/prisma/client.js';
import { EncryptionService } from '../crypto/encryption.service.js';
export interface ProvisionSuperAdminInput {
    email: string;
    password: string;
    fullName?: string;
}
export interface ProvisionSuperAdminDeps {
    supabaseAdmin: SupabaseClient;
    prisma: PrismaClient;
    encryption: EncryptionService;
}
export interface ProvisionSuperAdminResult {
    userId: string;
    email: string;
    createdAuthUser: boolean;
    createdAppUser: boolean;
}
export declare function validateBootstrapEnv(env: Record<string, string | undefined>): {
    directUrl: string;
    supabaseUrl: string;
    serviceRoleKey: string;
};
export declare function createBootstrapClients(env: Record<string, string | undefined>): ProvisionSuperAdminDeps;
export declare function provisionSuperAdmin(input: ProvisionSuperAdminInput, deps: ProvisionSuperAdminDeps): Promise<ProvisionSuperAdminResult>;
