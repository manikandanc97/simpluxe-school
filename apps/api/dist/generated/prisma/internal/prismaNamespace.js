import * as runtime from "@prisma/client/runtime/client";
export const PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export const PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export const PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export const PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export const PrismaClientValidationError = runtime.PrismaClientValidationError;
export const sql = runtime.sqltag;
export const empty = runtime.empty;
export const join = runtime.join;
export const raw = runtime.raw;
export const Sql = runtime.Sql;
export const Decimal = runtime.Decimal;
export const getExtensionContext = runtime.Extensions.getExtensionContext;
export const prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    School: 'School',
    User: 'User',
    SchoolMembership: 'SchoolMembership',
    AcademicYear: 'AcademicYear',
    Class: 'Class',
    Section: 'Section',
    Student: 'Student',
    StudentEnrollment: 'StudentEnrollment',
    ParentStudent: 'ParentStudent',
    TeacherSectionAssignment: 'TeacherSectionAssignment',
    AuditLog: 'AuditLog'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const SchoolScalarFieldEnum = {
    id: 'id',
    nameEncrypted: 'nameEncrypted',
    nameHash: 'nameHash',
    codeEncrypted: 'codeEncrypted',
    codeHash: 'codeHash',
    cityEncrypted: 'cityEncrypted',
    cityHash: 'cityHash',
    emailEncrypted: 'emailEncrypted',
    emailHash: 'emailHash',
    phoneEncrypted: 'phoneEncrypted',
    addressEncrypted: 'addressEncrypted',
    timezone: 'timezone',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const UserScalarFieldEnum = {
    id: 'id',
    emailEncrypted: 'emailEncrypted',
    emailHash: 'emailHash',
    fullNameEncrypted: 'fullNameEncrypted',
    phoneEncrypted: 'phoneEncrypted',
    isPlatformSuperAdmin: 'isPlatformSuperAdmin',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const SchoolMembershipScalarFieldEnum = {
    id: 'id',
    schoolId: 'schoolId',
    userId: 'userId',
    role: 'role',
    status: 'status',
    employeeIdEncrypted: 'employeeIdEncrypted',
    employeeIdHash: 'employeeIdHash',
    invitedBy: 'invitedBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const AcademicYearScalarFieldEnum = {
    id: 'id',
    schoolId: 'schoolId',
    name: 'name',
    startDate: 'startDate',
    endDate: 'endDate',
    isCurrent: 'isCurrent',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const ClassScalarFieldEnum = {
    id: 'id',
    schoolId: 'schoolId',
    name: 'name',
    displayOrder: 'displayOrder',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const SectionScalarFieldEnum = {
    id: 'id',
    schoolId: 'schoolId',
    academicYearId: 'academicYearId',
    classId: 'classId',
    name: 'name',
    capacity: 'capacity',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const StudentScalarFieldEnum = {
    id: 'id',
    schoolId: 'schoolId',
    admissionNoEncrypted: 'admissionNoEncrypted',
    admissionNoHash: 'admissionNoHash',
    firstNameEncrypted: 'firstNameEncrypted',
    lastNameEncrypted: 'lastNameEncrypted',
    dateOfBirthEncrypted: 'dateOfBirthEncrypted',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const StudentEnrollmentScalarFieldEnum = {
    id: 'id',
    schoolId: 'schoolId',
    studentId: 'studentId',
    academicYearId: 'academicYearId',
    sectionId: 'sectionId',
    rollNumberEncrypted: 'rollNumberEncrypted',
    status: 'status',
    previousEnrollmentId: 'previousEnrollmentId',
    effectiveFrom: 'effectiveFrom',
    effectiveTo: 'effectiveTo',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const ParentStudentScalarFieldEnum = {
    id: 'id',
    schoolId: 'schoolId',
    parentMembershipId: 'parentMembershipId',
    studentId: 'studentId',
    relationship: 'relationship',
    isPrimary: 'isPrimary',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const TeacherSectionAssignmentScalarFieldEnum = {
    id: 'id',
    schoolId: 'schoolId',
    teacherMembershipId: 'teacherMembershipId',
    sectionId: 'sectionId',
    subjectName: 'subjectName',
    isClassTeacher: 'isClassTeacher',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const AuditLogScalarFieldEnum = {
    id: 'id',
    schoolId: 'schoolId',
    actorUserId: 'actorUserId',
    action: 'action',
    entityType: 'entityType',
    entityId: 'entityId',
    metadata: 'metadata',
    createdAt: 'createdAt'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const NullableJsonNullValueInput = {
    DbNull: DbNull,
    JsonNull: JsonNull
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
export const JsonNullValueFilter = {
    DbNull: DbNull,
    JsonNull: JsonNull,
    AnyNull: AnyNull
};
export const defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map