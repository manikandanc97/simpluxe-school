import type { TenantContext } from '../tenant/tenant.types.js';
import { CreateParentDto, LinkParentStudentDto, ListParentsQueryDto, UpdateParentDto, UpdateParentStatusDto } from './dto/parents.dto.js';
import { ParentsService } from './parents.service.js';
export declare class ParentsController {
    private readonly parents;
    constructor(parents: ParentsService);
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
        items: import("./parents.service.js").ParentItem[];
    }>;
    listSelectableStudents(tenant: TenantContext): Promise<import("./parents.service.js").SelectableStudentItem[]>;
    findOne(tenant: TenantContext, membershipId: string): Promise<import("./parents.service.js").ParentItem>;
    create(tenant: TenantContext, dto: CreateParentDto): Promise<import("./parents.service.js").ParentItem>;
    update(tenant: TenantContext, membershipId: string, dto: UpdateParentDto): Promise<import("./parents.service.js").ParentItem>;
    updateStatus(tenant: TenantContext, membershipId: string, dto: UpdateParentStatusDto): Promise<import("./parents.service.js").ParentItem>;
    linkStudent(tenant: TenantContext, membershipId: string, dto: LinkParentStudentDto): Promise<import("./parents.service.js").ParentLinkedStudentItem>;
    unlinkStudent(tenant: TenantContext, membershipId: string, linkId: string): Promise<{
        unlinked: true;
        linkId: string;
    }>;
}
