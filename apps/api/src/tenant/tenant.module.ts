import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module.js';
import { RolesGuard } from './roles.guard.js';
import { TenantContextService } from './tenant-context.service.js';
import { TenantGuard } from './tenant.guard.js';

@Module({
  imports: [DatabaseModule],
  providers: [TenantContextService, TenantGuard, RolesGuard],
  exports: [TenantContextService, TenantGuard, RolesGuard],
})
export class TenantModule {}
