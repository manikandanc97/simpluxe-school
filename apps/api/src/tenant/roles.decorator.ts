import { SetMetadata } from '@nestjs/common';
import type { MembershipRole } from '../../generated/prisma/enums.js';

export const ROLES_KEY = 'tenant:roles';
export const SUPER_ADMIN_ONLY_KEY = 'tenant:super_admin_only';
export const REQUIRE_SCHOOL_KEY = 'tenant:require_school';

export const Roles = (...roles: MembershipRole[]) =>
  SetMetadata(ROLES_KEY, roles);

export const SuperAdminOnly = () => SetMetadata(SUPER_ADMIN_ONLY_KEY, true);

export const RequireSchool = () => SetMetadata(REQUIRE_SCHOOL_KEY, true);
