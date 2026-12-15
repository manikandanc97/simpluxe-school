import { PrismaService } from '../database/prisma.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import type { CreateClassDto, CreateSectionDto, UpdateClassDto, UpdateSectionDto } from './dto/classes.dto.js';
type SectionRecord = {
    id: string;
    academicYearId: string;
    classId: string;
    name: string;
    capacity: number | null;
    createdAt: Date;
    updatedAt: Date;
};
export declare class ClassesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(tenant: TenantContext, requestedAcademicYearId?: string): Promise<{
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
            sections: (SectionRecord & {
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
    updateClass(tenant: TenantContext, classId: string, dto: UpdateClassDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        displayOrder: number;
    }>;
    deleteClass(tenant: TenantContext, classId: string): Promise<{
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
    updateSection(tenant: TenantContext, sectionId: string, dto: UpdateSectionDto): Promise<{
        enrolledStudentCount: number;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        academicYearId: string;
        classId: string;
        capacity: number | null;
    }>;
    deleteSection(tenant: TenantContext, sectionId: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
    private withTenant;
    private requireClass;
    private requireAcademicYear;
    private requireSection;
    private ensureUniqueClassName;
    private ensureUniqueSectionName;
    private audit;
}
export {};
