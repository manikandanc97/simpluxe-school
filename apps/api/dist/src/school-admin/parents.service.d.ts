import { MembershipStatus, ParentRelationship, StudentStatus } from '../../generated/prisma/enums.js';
import { SupabaseClientsService } from '../auth/supabase-clients.service.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { type CreateParentDto, type LinkParentStudentDto, type ListParentsQueryDto, type UpdateParentDto, type UpdateParentStatusDto } from './dto/parents.dto.js';
export interface ParentLinkedStudentItem {
    linkId: string;
    studentId: string;
    admissionNo: string;
    fullName: string;
    studentStatus: StudentStatus;
    relationship: ParentRelationship;
    isPrimary: boolean;
    className: string | null;
    sectionName: string | null;
    createdAt: Date;
}
export interface ParentItem {
    id: string;
    membershipId: string;
    fullName: string;
    email: string;
    phone: string | null;
    membershipStatus: MembershipStatus;
    createdAt: Date;
    updatedAt: Date;
    linkedStudents: ParentLinkedStudentItem[];
    provisioning?: 'PROVISIONED' | 'EXISTING_USER';
}
export interface SelectableStudentItem {
    id: string;
    admissionNo: string;
    fullName: string;
    status: StudentStatus;
    className: string | null;
    sectionName: string | null;
}
export declare class ParentsService {
    private readonly tenantContextService;
    private readonly encryptionService;
    private readonly supabaseClients;
    constructor(tenantContextService: TenantContextService, encryptionService: EncryptionService, supabaseClients: SupabaseClientsService);
    private assertSchoolAdmin;
    private emailHash;
    private mapLinkedStudent;
    private mapParentMembership;
    list(tenant: TenantContext, query: ListParentsQueryDto): Promise<{
        summary: {
            totalParents: number;
            activeParents: number;
            linkedStudents: number;
        };
        pagination: {
            page: number;
            pageSize: number;
            totalItems: number;
            totalPages: number;
        };
        items: ParentItem[];
    }>;
    listSelectableStudents(tenant: TenantContext): Promise<SelectableStudentItem[]>;
    findOne(tenant: TenantContext, membershipId: string): Promise<ParentItem>;
    create(tenant: TenantContext, dto: CreateParentDto): Promise<ParentItem>;
    update(tenant: TenantContext, membershipId: string, dto: UpdateParentDto): Promise<ParentItem>;
    updateStatus(tenant: TenantContext, membershipId: string, dto: UpdateParentStatusDto): Promise<ParentItem>;
    linkStudent(tenant: TenantContext, membershipId: string, dto: LinkParentStudentDto): Promise<ParentLinkedStudentItem>;
    unlinkStudent(tenant: TenantContext, membershipId: string, linkId: string): Promise<{
        unlinked: true;
        linkId: string;
    }>;
}
