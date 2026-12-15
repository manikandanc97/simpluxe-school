import type { MembershipRole, MembershipStatus, UserStatus } from '../../generated/prisma/enums.js';
import type { AuthenticatedRequest } from '../auth/auth.types.js';
export interface TenantUser {
    id: string;
    email: string;
    fullName: string;
    status: UserStatus;
    isPlatformSuperAdmin: boolean;
}
export interface TenantMembership {
    membershipId: string;
    schoolId: string;
    schoolName: string;
    schoolCode: string;
    role: MembershipRole;
    status: MembershipStatus;
}
export interface TenantContext {
    user: TenantUser;
    isSuperAdmin: boolean;
    memberships: TenantMembership[];
    activeSchoolId: string | null;
    activeRoles: MembershipRole[];
}
export interface TenantAuthenticatedRequest extends AuthenticatedRequest {
    tenant?: TenantContext;
}
