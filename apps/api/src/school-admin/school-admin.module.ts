import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { TenantModule } from '../tenant/tenant.module.js';
import { AcademicYearsController } from './academic-years.controller.js';
import { AcademicYearsService } from './academic-years.service.js';
import { ClassesController } from './classes.controller.js';
import { ClassesService } from './classes.service.js';
import { SectionsController } from './sections.controller.js';
import { TeachersController } from './teachers.controller.js';
import { TeachersService } from './teachers.service.js';

@Module({
  imports: [AuthModule, TenantModule],
  controllers: [
    AcademicYearsController,
    ClassesController,
    SectionsController,
    TeachersController,
  ],
  providers: [AcademicYearsService, ClassesService, TeachersService],
})
export class SchoolAdminModule {}
