import { MembershipStatus } from '../../generated/prisma/enums.js';
import { SupabaseClientsService } from '../auth/supabase-clients.service.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { type CreateTeacherAssignmentDto, type CreateTeacherDto, type ListTeachersQueryDto, type UpdateTeacherAssignmentDto, type UpdateTeacherDto, type UpdateTeacherStatusDto } from './dto/teachers.dto.js';
export interface TeacherAssignmentItem {
    id: string;
    sectionId: string;
    sectionName: string;
    classId: string;
    className: string;
    academicYearId: string;
    subjectName: string | null;
    isClassTeacher: boolean;
    createdAt: Date;
}
export interface TeacherItem {
    id: string;
    membershipId: string;
    fullName: string;
    employeeId: string | null;
    email: string;
    phone: string | null;
    membershipStatus: MembershipStatus;
    createdAt: Date;
    updatedAt: Date;
    assignments: TeacherAssignmentItem[];
    provisioning?: 'PROVISIONED' | 'EXISTING_USER';
}
export declare class TeachersService {
    private readonly tenantContextService;
    private readonly encryptionService;
    private readonly supabaseClients;
    constructor(tenantContextService: TenantContextService, encryptionService: EncryptionService, supabaseClients: SupabaseClientsService);
    private assertSchoolAdmin;
    private emailHash;
    private assertUniqueEmployeeId;
    private resolveAcademicYears;
    private mapAssignment;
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
        items: TeacherItem[];
    }>;
    findOne(tenant: TenantContext, membershipId: string, academicYearId?: string): Promise<TeacherItem>;
    create(tenant: TenantContext, dto: CreateTeacherDto): Promise<TeacherItem>;
    update(tenant: TenantContext, membershipId: string, dto: UpdateTeacherDto): Promise<TeacherItem>;
    updateStatus(tenant: TenantContext, membershipId: string, dto: UpdateTeacherStatusDto): Promise<TeacherItem>;
    createAssignment(tenant: TenantContext, membershipId: string, dto: CreateTeacherAssignmentDto): Promise<TeacherAssignmentItem>;
    updateAssignment(tenant: TenantContext, membershipId: string, assignmentId: string, dto: UpdateTeacherAssignmentDto): Promise<TeacherAssignmentItem>;
    deleteAssignment(tenant: TenantContext, membershipId: string, assignmentId: string): Promise<{
        deleted: true;
        id: string;
    }>;
}
