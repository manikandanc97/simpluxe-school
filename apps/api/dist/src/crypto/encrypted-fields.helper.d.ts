import type { EncryptionService } from './encryption.service.js';
export interface EncryptedSchoolColumns {
    id: string;
    nameEncrypted: string;
    codeEncrypted: string;
    cityEncrypted: string;
    emailEncrypted?: string | null;
    phoneEncrypted?: string | null;
    addressEncrypted?: string | null;
}
export interface DecryptedSchoolFields {
    name: string;
    code: string;
    city: string;
    email: string | null;
    phone: string | null;
    address: string | null;
}
export declare function decryptSchoolFields(encryption: EncryptionService, row: EncryptedSchoolColumns): DecryptedSchoolFields;
export declare function buildSchoolEncryptionData(encryption: EncryptionService, schoolId: string, fields: {
    name?: string;
    code?: string;
    city?: string;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
}): Record<string, string | null>;
export interface EncryptedUserColumns {
    id: string;
    emailEncrypted: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
}
export declare function decryptUserFields(encryption: EncryptionService, row: EncryptedUserColumns): {
    email: string;
    fullName: string;
    phone: string | null;
};
export declare function buildUserEncryptionData(encryption: EncryptionService, userId: string, fields: {
    email: string;
    fullName: string;
    phone?: string | null;
}): {
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
};
export interface EncryptedStudentColumns {
    id: string;
    schoolId: string;
    admissionNoEncrypted: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted?: string | null;
}
export interface DecryptedStudentFields {
    admissionNo: string;
    firstName: string;
    lastName: string;
    fullName: string;
    dateOfBirth: string | null;
}
export declare function decryptStudentFields(encryption: EncryptionService, row: EncryptedStudentColumns): DecryptedStudentFields;
export declare function computeStudentAdmissionNoHash(encryption: EncryptionService, schoolId: string, admissionNo: string): string;
export declare function buildStudentEncryptionData(encryption: EncryptionService, schoolId: string, studentId: string, fields: {
    admissionNo?: string;
    firstName?: string;
    lastName?: string;
    dateOfBirth?: string | null;
}): Record<string, string | null>;
export declare function decryptEnrollmentRollNumber(encryption: EncryptionService, schoolId: string, enrollmentId: string, rollNumberEncrypted: string | null | undefined): string | null;
export declare function encryptEnrollmentRollNumber(encryption: EncryptionService, schoolId: string, enrollmentId: string, rollNumber: string | null | undefined): string | null;
export declare function computeTeacherEmployeeIdHash(encryption: EncryptionService, schoolId: string, employeeId: string): string;
export declare function encryptTeacherEmployeeId(encryption: EncryptionService, schoolId: string, membershipId: string, employeeId: string): {
    employeeIdEncrypted: string;
    employeeIdHash: string;
};
export declare function decryptTeacherEmployeeId(encryption: EncryptionService, schoolId: string, membershipId: string, employeeIdEncrypted: string | null | undefined): string | null;
