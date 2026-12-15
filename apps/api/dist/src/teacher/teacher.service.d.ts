import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
export declare class TeacherService {
    private readonly tenantContextService;
    constructor(tenantContextService: TenantContextService);
    private assertTeacher;
    getWorkspace(tenant: TenantContext, requestedAcademicYearId?: string): Promise<{
        school: {
            id: string;
            name: string;
            code: string;
        };
        academicYears: {
            id: string;
            name: string;
            isCurrent: boolean;
        }[];
        selectedAcademicYearId: string | null;
        summary: {
            assignedSectionsCount: number;
            totalAssignments: number;
            classTeacherCount: number;
            totalEnrolledStudents: number;
        };
        assignments: {
            id: string;
            sectionId: string;
            sectionName: string;
            capacity: number | null;
            enrolledStudentCount: number;
            classId: string;
            className: string;
            academicYearId: string;
            subjectName: string | null;
            isClassTeacher: boolean;
            createdAt: Date;
        }[];
    }>;
}
