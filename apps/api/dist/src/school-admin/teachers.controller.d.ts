import type { TenantContext } from '../tenant/tenant.types.js';
import { CreateTeacherAssignmentDto, CreateTeacherDto, ListTeachersQueryDto, UpdateTeacherAssignmentDto, UpdateTeacherDto, UpdateTeacherStatusDto } from './dto/teachers.dto.js';
import { TeachersService } from './teachers.service.js';
export declare class TeachersController {
    private readonly teachers;
    constructor(teachers: TeachersService);
    list(tenant: TenantContext, query: ListTeachersQueryDto): Promise<{
        academicYears: {
            id: string;
            name: string;
            isCurrent: boolean;
        }[];
        selectedAcademicYearId: string | null;
        summary: {
            totalTeachers: number;
            activeTeachers: number;
            inactiveTeachers: number;
            suspendedTeachers: number;
            invitedTeachers: number;
            assignedTeachersInYear: number;
        };
        pagination: {
            page: number;
            pageSize: number;
            totalItems: number;
            totalPages: number;
        };
        items: import("./teachers.service.js").TeacherItem[];
    }>;
    findOne(tenant: TenantContext, membershipId: string, academicYearId?: string): Promise<import("./teachers.service.js").TeacherItem>;
    create(tenant: TenantContext, dto: CreateTeacherDto): Promise<import("./teachers.service.js").TeacherItem>;
    update(tenant: TenantContext, membershipId: string, dto: UpdateTeacherDto): Promise<import("./teachers.service.js").TeacherItem>;
    updateStatus(tenant: TenantContext, membershipId: string, dto: UpdateTeacherStatusDto): Promise<import("./teachers.service.js").TeacherItem>;
    createAssignment(tenant: TenantContext, membershipId: string, dto: CreateTeacherAssignmentDto): Promise<import("./teachers.service.js").TeacherAssignmentItem>;
    updateAssignment(tenant: TenantContext, membershipId: string, assignmentId: string, dto: UpdateTeacherAssignmentDto): Promise<import("./teachers.service.js").TeacherAssignmentItem>;
    deleteAssignment(tenant: TenantContext, membershipId: string, assignmentId: string): Promise<{
        deleted: true;
        id: string;
    }>;
}
