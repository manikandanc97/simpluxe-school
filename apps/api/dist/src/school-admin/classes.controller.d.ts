import type { TenantContext } from '../tenant/tenant.types.js';
import { ClassesService } from './classes.service.js';
import { CreateClassDto, CreateSectionDto, ListClassesQueryDto, UpdateClassDto } from './dto/classes.dto.js';
export declare class ClassesController {
    private readonly classes;
    constructor(classes: ClassesService);
    list(tenant: TenantContext, query: ListClassesQueryDto): Promise<{
        academicYears: {
            id: string;
            name: string;
            isCurrent: boolean;
        }[];
        selectedAcademicYearId: string | null;
        summary: {
            totalClasses: number;
            totalSections: number;
            totalEnrolledStudents: number;
        };
        items: {
            sectionCount: number;
            enrolledStudentCount: number;
            sections: ({
                id: string;
                academicYearId: string;
                classId: string;
                name: string;
                capacity: number | null;
                createdAt: Date;
                updatedAt: Date;
            } & {
                enrolledStudentCount: number;
            })[];
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            displayOrder: number;
        }[];
    }>;
    createClass(tenant: TenantContext, dto: CreateClassDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        displayOrder: number;
    }>;
    updateClass(tenant: TenantContext, id: string, dto: UpdateClassDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        displayOrder: number;
    }>;
    deleteClass(tenant: TenantContext, id: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
    createSection(tenant: TenantContext, classId: string, dto: CreateSectionDto): Promise<{
        enrolledStudentCount: number;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        academicYearId: string;
        classId: string;
        capacity: number | null;
    }>;
}
