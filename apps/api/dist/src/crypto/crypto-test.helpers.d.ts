import type { CryptoConfig } from './crypto.config.js';
import { EncryptionService } from './encryption.service.js';
export declare function createTestCryptoConfig(overrides?: Partial<CryptoConfig>): CryptoConfig;
export declare function createTestEncryptionService(overrides?: Partial<CryptoConfig>): EncryptionService;
export declare function mockEncryptedSchoolFields(encryption: EncryptionService, schoolId: string, fields: {
    name: string;
    code: string;
    city: string;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
}): {
    nameEncrypted: string;
    codeEncrypted: string;
    cityEncrypted: string;
    emailEncrypted: string | null;
    phoneEncrypted: string | null;
    addressEncrypted: string | null;
};
export declare function mockEncryptedUserFields(encryption: EncryptionService, userId: string, fields: {
    email: string;
    fullName: string;
    phone?: string | null;
}): {
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
};
