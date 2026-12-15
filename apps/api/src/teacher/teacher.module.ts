import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { TenantModule } from '../tenant/tenant.module.js';
import { TeacherController } from './teacher.controller.js';
import { TeacherService } from './teacher.service.js';

@Module({
  imports: [AuthModule, TenantModule],
  controllers: [TeacherController],
  providers: [TeacherService],
})
export class TeacherModule {}
