import { MembershipStatus, ParentRelationship } from '../../../generated/prisma/enums.js';
export declare enum ParentStatusFilter {
    ALL = "ALL",
    ACTIVE = "ACTIVE",
    SUSPENDED = "SUSPENDED",
    INVITED = "INVITED"
}
export declare class ListParentsQueryDto {
    search?: string;
    status?: ParentStatusFilter;
    page?: number;
    pageSize?: number;
}
export declare class CreateParentDto {
    fullName: string;
    email: string;
    phone?: string | null;
    studentId?: string;
    relationship?: ParentRelationship;
    isPrimary?: boolean;
}
export declare class UpdateParentDto {
    fullName: string;
    phone?: string | null;
}
export declare class UpdateParentStatusDto {
    status: MembershipStatus;
}
export declare class LinkParentStudentDto {
    studentId: string;
    relationship: ParentRelationship;
    isPrimary?: boolean;
}
