import { EnrollmentStatus, StudentStatus } from '../../generated/prisma/enums.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import { type CreateStudentDto, type ListStudentsQueryDto, type UpdateStudentDto, type UpdateStudentStatusDto } from './dto/students.dto.js';
export interface StudentEnrollmentItem {
    id: string;
    academicYearId: string;
    academicYearName: string;
    academicYearIsCurrent: boolean;
    classId: string;
    className: string;
    sectionId: string;
    sectionName: string;
    rollNumber: string | null;
    status: EnrollmentStatus;
    previousEnrollmentId: string | null;
    effectiveFrom: Date;
    effectiveTo: Date | null;
    createdAt: Date;
}
export interface StudentItem {
    id: string;
    admissionNo: string;
    firstName: string;
    lastName: string;
    fullName: string;
    dateOfBirth: string | null;
    status: StudentStatus;
    currentEnrollment: StudentEnrollmentItem | null;
    createdAt: Date;
    updatedAt: Date;
}
export interface StudentDetailItem extends StudentItem {
    enrollments: StudentEnrollmentItem[];
}
export declare class StudentsService {
    private readonly tenantContextService;
    private readonly encryptionService;
    constructor(tenantContextService: TenantContextService, encryptionService: EncryptionService);
    private assertSchoolAdmin;
    private resolveAcademicYears;
    private mapEnrollment;
    private validateSectionAndAcademicYear;
    private assertSectionCapacity;
    private assertUniqueAdmissionNo;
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
        items: StudentItem[];
    }>;
    findOne(tenant: TenantContext, studentId: string, academicYearId?: string): Promise<StudentDetailItem>;
    create(tenant: TenantContext, dto: CreateStudentDto): Promise<StudentDetailItem>;
    update(tenant: TenantContext, studentId: string, dto: UpdateStudentDto): Promise<StudentDetailItem>;
    updateStatus(tenant: TenantContext, studentId: string, dto: UpdateStudentStatusDto): Promise<{
        id: string;
        status: StudentStatus;
        updatedAt: Date;
    }>;
}
