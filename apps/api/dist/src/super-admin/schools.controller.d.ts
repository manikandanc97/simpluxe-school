import { AssignSchoolAdministratorDto, UpdateSchoolAdministratorStatusDto } from './dto/school-administrators.dto.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { CreateSchoolDto, ListSchoolsQueryDto, UpdateSchoolDto, UpdateSchoolStatusDto } from './dto/schools.dto.js';
import { SchoolAdministratorsService } from './school-administrators.service.js';
import { SchoolsService } from './schools.service.js';
export declare class SchoolsController {
    private readonly schoolsService;
    private readonly schoolAdministratorsService;
    constructor(schoolsService: SchoolsService, schoolAdministratorsService: SchoolAdministratorsService);
    listAdministrators(tenant: TenantContext, id: string): Promise<import("./school-administrators.service.js").SchoolAdministratorResult[]>;
    assignAdministrator(tenant: TenantContext, id: string, dto: AssignSchoolAdministratorDto): Promise<import("./school-administrators.service.js").SchoolAdministratorResult>;
    updateAdministratorStatus(tenant: TenantContext, id: string, membershipId: string, dto: UpdateSchoolAdministratorStatusDto): Promise<import("./school-administrators.service.js").SchoolAdministratorResult>;
    listSchools(tenant: TenantContext, query: ListSchoolsQueryDto): Promise<import("./schools.service.js").ListSchoolsResponse>;
    getSchoolById(tenant: TenantContext, id: string): Promise<import("./schools.service.js").SchoolDetailResponse>;
    createSchool(tenant: TenantContext, dto: CreateSchoolDto): Promise<import("./schools.service.js").SchoolSummaryItem>;
    updateSchool(tenant: TenantContext, id: string, dto: UpdateSchoolDto): Promise<import("./schools.service.js").SchoolSummaryItem>;
    updateSchoolStatus(tenant: TenantContext, id: string, dto: UpdateSchoolStatusDto): Promise<import("./schools.service.js").SchoolSummaryItem>;
    archiveOrDeleteSchool(tenant: TenantContext, id: string): Promise<import("./schools.service.js").ArchiveOrDeleteSchoolResponse>;
}
