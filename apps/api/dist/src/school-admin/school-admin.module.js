var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';
import { TenantModule } from '../tenant/tenant.module.js';
import { AcademicYearsController } from './academic-years.controller.js';
import { AcademicYearsService } from './academic-years.service.js';
import { ClassesController } from './classes.controller.js';
import { ClassesService } from './classes.service.js';
import { ParentsController } from './parents.controller.js';
import { ParentsService } from './parents.service.js';
import { SectionsController } from './sections.controller.js';
import { StudentsController } from './students.controller.js';
import { StudentsService } from './students.service.js';
import { TeachersController } from './teachers.controller.js';
import { TeachersService } from './teachers.service.js';
let SchoolAdminModule = class SchoolAdminModule {
};
SchoolAdminModule = __decorate([
    Module({
        imports: [AuthModule, TenantModule],
        controllers: [
            AcademicYearsController,
            ClassesController,
            ParentsController,
            SectionsController,
            StudentsController,
            TeachersController,
        ],
        providers: [
            AcademicYearsService,
            ClassesService,
            ParentsService,
            StudentsService,
            TeachersService,
        ],
    })
], SchoolAdminModule);
export { SchoolAdminModule };
//# sourceMappingURL=school-admin.module.js.map