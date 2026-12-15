import { StudentStatus } from '../../../generated/prisma/enums.js';
export declare enum StudentStatusFilter {
    ALL = "ALL",
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    ALUMNI = "ALUMNI",
    TRANSFERRED = "TRANSFERRED"
}
export declare class ListStudentsQueryDto {
    academicYearId?: string;
    classId?: string;
    sectionId?: string;
    status?: StudentStatusFilter;
    search?: string;
    page?: number;
    pageSize?: number;
}
export declare class CreateStudentDto {
    admissionNo: string;
    firstName: string;
    lastName: string;
    academicYearId: string;
    classId?: string;
    sectionId: string;
    rollNumber?: string | null;
    dateOfBirth?: string | null;
    status?: StudentStatus;
}
export declare class UpdateStudentDto {
    admissionNo?: string;
    firstName?: string;
    lastName?: string;
    academicYearId?: string;
    classId?: string;
    sectionId?: string;
    rollNumber?: string | null;
    dateOfBirth?: string | null;
    status?: StudentStatus;
}
export declare class UpdateStudentStatusDto {
    status: StudentStatus;
}
