import { MembershipStatus } from '../../../generated/prisma/enums.js';
export declare enum TeacherStatusFilter {
    ALL = "ALL",
    ACTIVE = "ACTIVE",
    SUSPENDED = "SUSPENDED",
    INVITED = "INVITED"
}
export declare class ListTeachersQueryDto {
    academicYearId?: string;
    search?: string;
    status?: TeacherStatusFilter;
    page?: number;
    pageSize?: number;
}
export declare class CreateTeacherDto {
    fullName: string;
    employeeId: string;
    email: string;
    phone?: string | null;
}
export declare class UpdateTeacherDto {
    fullName: string;
    employeeId?: string;
    phone?: string | null;
}
export declare class UpdateTeacherStatusDto {
    status: MembershipStatus;
}
export declare class CreateTeacherAssignmentDto {
    sectionId: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
}
export declare class UpdateTeacherAssignmentDto {
    subjectName?: string | null;
    isClassTeacher?: boolean;
}
