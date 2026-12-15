import 'reflect-metadata';
import { ForbiddenException, type ExecutionContext } from '@nestjs/common';
import { GUARDS_METADATA } from '@nestjs/common/constants.js';
import { Reflector } from '@nestjs/core';
import { describe, expect, it } from 'vitest';
import { AuthGuard } from '../auth/auth.guard.js';
import { SUPER_ADMIN_ONLY_KEY } from '../tenant/roles.decorator.js';
import { RolesGuard } from '../tenant/roles.guard.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import { SchoolsController } from './schools.controller.js';

describe('SchoolsController authorization metadata', () => {
  it('enforces AuthGuard, TenantGuard, RolesGuard, and @SuperAdminOnly()', () => {
    const guards = Reflect.getMetadata(
      GUARDS_METADATA,
      SchoolsController,
    ) as unknown[];
    const superAdminOnly = Reflect.getMetadata(
      SUPER_ADMIN_ONLY_KEY,
      SchoolsController,
    ) as boolean;

    expect(guards).toEqual([AuthGuard, TenantGuard, RolesGuard]);
    expect(superAdminOnly).toBe(true);
  });

  it('rejects non-super-admin requests via RolesGuard', () => {
    const reflector = new Reflector();
    const rolesGuard = new RolesGuard(reflector);

    const controllerPrototype = SchoolsController.prototype as unknown as {
      listSchools: () => unknown;
    };
    const context = {
      getType: () => 'http',
      getHandler: () => controllerPrototype.listSchools,
      getClass: () => SchoolsController,
      switchToHttp: () => ({
        getRequest: () => ({
          tenant: {
            user: {
              id: '11111111-1111-4111-8111-111111111111',
              email: 'admin@school.edu',
              fullName: 'School Admin',
              status: 'ACTIVE',
              isPlatformSuperAdmin: false,
            },
            isSuperAdmin: false,
            memberships: [],
            activeSchoolId: null,
            activeRoles: [],
          },
        }),
      }),
    } as unknown as ExecutionContext;

    expect(() => rolesGuard.canActivate(context)).toThrow(ForbiddenException);
  });
});
