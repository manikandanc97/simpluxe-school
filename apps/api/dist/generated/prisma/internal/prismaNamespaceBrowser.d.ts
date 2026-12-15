import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly School: "School";
    readonly User: "User";
    readonly SchoolMembership: "SchoolMembership";
    readonly AcademicYear: "AcademicYear";
    readonly Class: "Class";
    readonly Section: "Section";
    readonly Student: "Student";
    readonly StudentEnrollment: "StudentEnrollment";
    readonly ParentStudent: "ParentStudent";
    readonly TeacherSectionAssignment: "TeacherSectionAssignment";
    readonly AuditLog: "AuditLog";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const SchoolScalarFieldEnum: {
    readonly id: "id";
    readonly nameEncrypted: "nameEncrypted";
    readonly nameHash: "nameHash";
    readonly codeEncrypted: "codeEncrypted";
    readonly codeHash: "codeHash";
    readonly cityEncrypted: "cityEncrypted";
    readonly cityHash: "cityHash";
    readonly emailEncrypted: "emailEncrypted";
    readonly emailHash: "emailHash";
    readonly phoneEncrypted: "phoneEncrypted";
    readonly addressEncrypted: "addressEncrypted";
    readonly timezone: "timezone";
    readonly status: "status";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type SchoolScalarFieldEnum = (typeof SchoolScalarFieldEnum)[keyof typeof SchoolScalarFieldEnum];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly emailEncrypted: "emailEncrypted";
    readonly emailHash: "emailHash";
    readonly fullNameEncrypted: "fullNameEncrypted";
    readonly phoneEncrypted: "phoneEncrypted";
    readonly isPlatformSuperAdmin: "isPlatformSuperAdmin";
    readonly status: "status";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const SchoolMembershipScalarFieldEnum: {
    readonly id: "id";
    readonly schoolId: "schoolId";
    readonly userId: "userId";
    readonly role: "role";
    readonly status: "status";
    readonly employeeIdEncrypted: "employeeIdEncrypted";
    readonly employeeIdHash: "employeeIdHash";
    readonly invitedBy: "invitedBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type SchoolMembershipScalarFieldEnum = (typeof SchoolMembershipScalarFieldEnum)[keyof typeof SchoolMembershipScalarFieldEnum];
export declare const AcademicYearScalarFieldEnum: {
    readonly id: "id";
    readonly schoolId: "schoolId";
    readonly name: "name";
    readonly startDate: "startDate";
    readonly endDate: "endDate";
    readonly isCurrent: "isCurrent";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AcademicYearScalarFieldEnum = (typeof AcademicYearScalarFieldEnum)[keyof typeof AcademicYearScalarFieldEnum];
export declare const ClassScalarFieldEnum: {
    readonly id: "id";
    readonly schoolId: "schoolId";
    readonly name: "name";
    readonly displayOrder: "displayOrder";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ClassScalarFieldEnum = (typeof ClassScalarFieldEnum)[keyof typeof ClassScalarFieldEnum];
export declare const SectionScalarFieldEnum: {
    readonly id: "id";
    readonly schoolId: "schoolId";
    readonly academicYearId: "academicYearId";
    readonly classId: "classId";
    readonly name: "name";
    readonly capacity: "capacity";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type SectionScalarFieldEnum = (typeof SectionScalarFieldEnum)[keyof typeof SectionScalarFieldEnum];
export declare const StudentScalarFieldEnum: {
    readonly id: "id";
    readonly schoolId: "schoolId";
    readonly admissionNoEncrypted: "admissionNoEncrypted";
    readonly admissionNoHash: "admissionNoHash";
    readonly firstNameEncrypted: "firstNameEncrypted";
    readonly lastNameEncrypted: "lastNameEncrypted";
    readonly dateOfBirthEncrypted: "dateOfBirthEncrypted";
    readonly status: "status";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type StudentScalarFieldEnum = (typeof StudentScalarFieldEnum)[keyof typeof StudentScalarFieldEnum];
export declare const StudentEnrollmentScalarFieldEnum: {
    readonly id: "id";
    readonly schoolId: "schoolId";
    readonly studentId: "studentId";
    readonly academicYearId: "academicYearId";
    readonly sectionId: "sectionId";
    readonly rollNumberEncrypted: "rollNumberEncrypted";
    readonly status: "status";
    readonly previousEnrollmentId: "previousEnrollmentId";
    readonly effectiveFrom: "effectiveFrom";
    readonly effectiveTo: "effectiveTo";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type StudentEnrollmentScalarFieldEnum = (typeof StudentEnrollmentScalarFieldEnum)[keyof typeof StudentEnrollmentScalarFieldEnum];
export declare const ParentStudentScalarFieldEnum: {
    readonly id: "id";
    readonly schoolId: "schoolId";
    readonly parentMembershipId: "parentMembershipId";
    readonly studentId: "studentId";
    readonly relationship: "relationship";
    readonly isPrimary: "isPrimary";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ParentStudentScalarFieldEnum = (typeof ParentStudentScalarFieldEnum)[keyof typeof ParentStudentScalarFieldEnum];
export declare const TeacherSectionAssignmentScalarFieldEnum: {
    readonly id: "id";
    readonly schoolId: "schoolId";
    readonly teacherMembershipId: "teacherMembershipId";
    readonly sectionId: "sectionId";
    readonly subjectName: "subjectName";
    readonly isClassTeacher: "isClassTeacher";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type TeacherSectionAssignmentScalarFieldEnum = (typeof TeacherSectionAssignmentScalarFieldEnum)[keyof typeof TeacherSectionAssignmentScalarFieldEnum];
export declare const AuditLogScalarFieldEnum: {
    readonly id: "id";
    readonly schoolId: "schoolId";
    readonly actorUserId: "actorUserId";
    readonly action: "action";
    readonly entityType: "entityType";
    readonly entityId: "entityId";
    readonly metadata: "metadata";
    readonly createdAt: "createdAt";
};
export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: import("@prisma/client-runtime-utils").DbNullClass;
    readonly JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
    readonly AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
