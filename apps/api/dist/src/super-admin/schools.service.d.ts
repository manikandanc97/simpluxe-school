import { SchoolStatus } from '../../generated/prisma/enums.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import type { CreateSchoolDto, ListSchoolsQueryDto, UpdateSchoolDto, UpdateSchoolStatusDto } from './dto/schools.dto.js';
export interface SchoolSummaryItem {
    id: string;
    name: string;
    code: string;
    city: string;
    email: string | null;
    phone: string | null;
    address: string | null;
    timezone: string;
    status: SchoolStatus;
    createdAt: Date;
    updatedAt: Date;
    studentCount: number;
}
export interface ListSchoolsResponse {
    items: SchoolSummaryItem[];
    pagination: {
        page: number;
        pageSize: number;
        totalItems: number;
        totalPages: number;
    };
    summary: {
        total: number;
        active: number;
        inactive: number;
    };
}
export interface SchoolAdministratorItem {
    id: string;
    membershipId: string;
    fullName: string;
    email: string;
    phone: string | null;
    membershipStatus: string;
    assignedAt: Date;
}
export interface SchoolDetailResponse {
    id: string;
    name: string;
    code: string;
    city: string;
    email: string | null;
    phone: string | null;
    address: string | null;
    timezone: string;
    status: SchoolStatus;
    createdAt: Date;
    updatedAt: Date;
    currentAcademicYear: string | null;
    metrics: {
        students: number;
        teachers: number;
        classes: number;
        sections: number;
    };
    administrators: SchoolAdministratorItem[];
}
export interface ArchiveOrDeleteSchoolResponse {
    action: 'ARCHIVED' | 'DELETED';
    school: {
        id: string;
        name: string;
        code: string;
        status: SchoolStatus;
    };
}
export declare class SchoolsService {
    private readonly tenantContextService;
    private readonly encryptionService;
    constructor(tenantContextService: TenantContextService, encryptionService: EncryptionService);
    private assertSuperAdmin;
    listSchools(tenant: TenantContext, query: ListSchoolsQueryDto): Promise<ListSchoolsResponse>;
    getSchoolById(tenant: TenantContext, schoolId: string): Promise<SchoolDetailResponse>;
    createSchool(tenant: TenantContext, dto: CreateSchoolDto): Promise<SchoolSummaryItem>;
    updateSchool(tenant: TenantContext, schoolId: string, dto: UpdateSchoolDto): Promise<SchoolSummaryItem>;
    updateSchoolStatus(tenant: TenantContext, schoolId: string, dto: UpdateSchoolStatusDto): Promise<SchoolSummaryItem>;
    archiveOrDeleteSchool(tenant: TenantContext, schoolId: string): Promise<ArchiveOrDeleteSchoolResponse>;
}
