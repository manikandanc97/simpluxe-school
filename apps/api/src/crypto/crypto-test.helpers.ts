import { randomBytes } from 'node:crypto';
import type { CryptoConfig } from './crypto.config.js';
import {
  buildSchoolEncryptionData,
  buildUserEncryptionData,
} from './encrypted-fields.helper.js';
import { EncryptionService } from './encryption.service.js';

export function createTestCryptoConfig(overrides?: Partial<CryptoConfig>): CryptoConfig {
  const encV1 = randomBytes(32);
  const bidxV1 = randomBytes(32);

  return {
    currentEncryptionKeyVersion: overrides?.currentEncryptionKeyVersion ?? 'v1',
    encryptionKeys: overrides?.encryptionKeys ?? new Map([['v1', encV1]]),
    currentBlindIndexKeyVersion: overrides?.currentBlindIndexKeyVersion ?? 'v1',
    blindIndexKeys: overrides?.blindIndexKeys ?? new Map([['v1', bidxV1]]),
  };
}

export function createTestEncryptionService(
  overrides?: Partial<CryptoConfig>,
): EncryptionService {
  return new EncryptionService(createTestCryptoConfig(overrides));
}

export function mockEncryptedSchoolFields(
  encryption: EncryptionService,
  schoolId: string,
  fields: {
    name: string;
    code: string;
    city: string;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
  },
) {
  const data = buildSchoolEncryptionData(encryption, schoolId, {
    name: fields.name,
    code: fields.code,
    city: fields.city,
    email: fields.email ?? null,
    phone: fields.phone ?? null,
    address: fields.address ?? null,
  });
  return {
    nameEncrypted: data.nameEncrypted!,
    codeEncrypted: data.codeEncrypted!,
    cityEncrypted: data.cityEncrypted!,
    emailEncrypted: data.emailEncrypted ?? null,
    phoneEncrypted: data.phoneEncrypted ?? null,
    addressEncrypted: data.addressEncrypted ?? null,
  };
}

export function mockEncryptedUserFields(
  encryption: EncryptionService,
  userId: string,
  fields: {
    email: string;
    fullName: string;
    phone?: string | null;
  },
) {
  return buildUserEncryptionData(encryption, userId, {
    email: fields.email,
    fullName: fields.fullName,
    phone: fields.phone ?? null,
  });
}
