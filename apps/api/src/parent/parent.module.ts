import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { TenantModule } from '../tenant/tenant.module.js';
import { ParentController } from './parent.controller.js';
import { ParentService } from './parent.service.js';

@Module({
  imports: [AuthModule, TenantModule],
  controllers: [ParentController],
  providers: [ParentService],
})
export class ParentModule {}
