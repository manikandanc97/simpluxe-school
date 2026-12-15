import { EnrollmentStatus, ParentRelationship, StudentStatus } from '../../generated/prisma/enums.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
export interface ParentChildEnrollment {
    id: string;
    academicYearId: string;
    academicYearName: string;
    academicYearIsCurrent: boolean;
    className: string;
    sectionName: string;
    rollNumber: string | null;
    status: EnrollmentStatus;
}
export interface ParentChildItem {
    linkId: string;
    studentId: string;
    admissionNo: string;
    firstName: string;
    lastName: string;
    fullName: string;
    status: StudentStatus;
    relationship: ParentRelationship;
    isPrimary: boolean;
    currentEnrollment: ParentChildEnrollment | null;
}
export interface ParentWorkspaceResponse {
    school: {
        id: string;
        name: string;
        code: string;
    };
    children: ParentChildItem[];
}
export declare class ParentService {
    private readonly tenantContextService;
    private readonly encryptionService;
    constructor(tenantContextService: TenantContextService, encryptionService: EncryptionService);
    private assertParent;
    getWorkspace(tenant: TenantContext): Promise<ParentWorkspaceResponse>;
}
