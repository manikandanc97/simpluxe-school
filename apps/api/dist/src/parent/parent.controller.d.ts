import type { TenantContext } from '../tenant/tenant.types.js';
import { ParentService } from './parent.service.js';
export declare class ParentController {
    private readonly parentService;
    constructor(parentService: ParentService);
    getWorkspace(tenant: TenantContext): Promise<import("./parent.service.js").ParentWorkspaceResponse>;
}
