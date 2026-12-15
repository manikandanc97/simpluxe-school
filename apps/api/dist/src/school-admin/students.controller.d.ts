import type { TenantContext } from '../tenant/tenant.types.js';
import { CreateStudentDto, ListStudentsQueryDto, UpdateStudentDto, UpdateStudentStatusDto } from './dto/students.dto.js';
import { StudentsService } from './students.service.js';
export declare class StudentsController {
    private readonly students;
    constructor(students: StudentsService);
    list(tenant: TenantContext, query: ListStudentsQueryDto): Promise<{
        academicYears: {
            id: string;
            name: string;
            isCurrent: boolean;
        }[];
        selectedAcademicYearId: string | null;
        classes: {
            sections: {
                id: string;
                name: string;
                classId: string;
                academicYearId: string;
                capacity: number | null;
                enrolledStudentCount: number;
            }[];
            id: string;
            name: string;
            displayOrder: number;
        }[];
        summary: {
            totalStudents: number;
            activeStudents: number;
            inactiveStudents: number;
        };
        pagination: {
            page: number;
            pageSize: number;
            totalItems: number;
            totalPages: number;
        };
        items: import("./students.service.js").StudentItem[];
    }>;
    findOne(tenant: TenantContext, studentId: string, academicYearId?: string): Promise<import("./students.service.js").StudentDetailItem>;
    create(tenant: TenantContext, dto: CreateStudentDto): Promise<import("./students.service.js").StudentDetailItem>;
    update(tenant: TenantContext, studentId: string, dto: UpdateStudentDto): Promise<import("./students.service.js").StudentDetailItem>;
    updateStatus(tenant: TenantContext, studentId: string, dto: UpdateStudentStatusDto): Promise<{
        id: string;
        status: import("../../generated/prisma/enums.js").StudentStatus;
        updatedAt: Date;
    }>;
}
