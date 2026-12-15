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
