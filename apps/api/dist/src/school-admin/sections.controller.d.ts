import type { TenantContext } from '../tenant/tenant.types.js';
import { ClassesService } from './classes.service.js';
import { UpdateSectionDto } from './dto/classes.dto.js';
export declare class SectionsController {
    private readonly classes;
    constructor(classes: ClassesService);
    updateSection(tenant: TenantContext, id: string, dto: UpdateSectionDto): Promise<{
        enrolledStudentCount: number;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        academicYearId: string;
        classId: string;
        capacity: number | null;
    }>;
    deleteSection(tenant: TenantContext, id: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
}
