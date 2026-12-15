import type { MembershipRole } from '../../generated/prisma/enums.js';
export declare const ROLES_KEY = "tenant:roles";
export declare const SUPER_ADMIN_ONLY_KEY = "tenant:super_admin_only";
export declare const REQUIRE_SCHOOL_KEY = "tenant:require_school";
export declare const Roles: (...roles: MembershipRole[]) => import("@nestjs/common").CustomDecorator<string>;
export declare const SuperAdminOnly: () => import("@nestjs/common").CustomDecorator<string>;
export declare const RequireSchool: () => import("@nestjs/common").CustomDecorator<string>;
