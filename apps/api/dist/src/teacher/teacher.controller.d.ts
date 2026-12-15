import type { TenantContext } from '../tenant/tenant.types.js';
import { TeacherService } from './teacher.service.js';
export declare class TeacherController {
    private readonly teacherService;
    constructor(teacherService: TeacherService);
    getWorkspace(tenant: TenantContext, academicYearId?: string): Promise<{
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
