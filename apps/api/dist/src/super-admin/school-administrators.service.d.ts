import { ConfigService } from '@nestjs/config';
import { MembershipStatus } from '../../generated/prisma/enums.js';
import { SupabaseClientsService } from '../auth/supabase-clients.service.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import type { AssignSchoolAdministratorDto, UpdateSchoolAdministratorStatusDto } from './dto/school-administrators.dto.js';
export interface SchoolAdministratorResult {
    id: string;
    membershipId: string;
    fullName: string;
    email: string;
    phone: string | null;
    membershipStatus: MembershipStatus;
    assignedAt: Date;
    provisioning: 'INVITED' | 'EXISTING_USER';
}
export declare class SchoolAdministratorsService {
    private readonly tenantContextService;
    private readonly encryptionService;
    private readonly supabaseClients;
    private readonly inviteRedirectUrl;
    constructor(tenantContextService: TenantContextService, encryptionService: EncryptionService, supabaseClients: SupabaseClientsService, configService: ConfigService);
    private assertSuperAdmin;
    private emailHash;
    list(tenant: TenantContext, schoolId: string): Promise<SchoolAdministratorResult[]>;
    assign(tenant: TenantContext, schoolId: string, dto: AssignSchoolAdministratorDto): Promise<SchoolAdministratorResult>;
    private createMembership;
    updateStatus(tenant: TenantContext, schoolId: string, membershipId: string, dto: UpdateSchoolAdministratorStatusDto): Promise<SchoolAdministratorResult>;
}
