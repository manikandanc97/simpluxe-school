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

export function decryptSchoolFields(
  encryption: EncryptionService,
  row: EncryptedSchoolColumns,
): DecryptedSchoolFields {
  const baseAad = { tenantId: row.id, entity: 'school', recordId: row.id };

  return {
    name: encryption.decrypt(row.nameEncrypted, { ...baseAad, field: 'name' }),
    code: encryption.decrypt(row.codeEncrypted, { ...baseAad, field: 'code' }),
    city: encryption.decrypt(row.cityEncrypted, { ...baseAad, field: 'city' }),
    email: encryption.decryptNullable(row.emailEncrypted, {
      ...baseAad,
      field: 'email',
    }),
    phone: encryption.decryptNullable(row.phoneEncrypted, {
      ...baseAad,
      field: 'phone',
    }),
    address: encryption.decryptNullable(row.addressEncrypted, {
      ...baseAad,
      field: 'address',
    }),
  };
}

export function buildSchoolEncryptionData(
  encryption: EncryptionService,
  schoolId: string,
  fields: {
    name?: string;
    code?: string;
    city?: string;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
  },
): Record<string, string | null> {
  const baseAad = { tenantId: schoolId, entity: 'school', recordId: schoolId };
  const data: Record<string, string | null> = {};

  if (fields.name !== undefined) {
    data.nameEncrypted = encryption.encrypt(fields.name, {
      ...baseAad,
      field: 'name',
    });
    data.nameHash = encryption.computeBlindIndex(fields.name, {
      tenantId: 'platform',
      entity: 'school',
      field: 'name',
      normalization: 'text',
    });
  }

  if (fields.code !== undefined) {
    data.codeEncrypted = encryption.encrypt(fields.code, {
      ...baseAad,
      field: 'code',
    });
    data.codeHash = encryption.computeBlindIndex(fields.code, {
      tenantId: 'platform',
      entity: 'school',
      field: 'code',
      normalization: 'code',
    });
  }

  if (fields.city !== undefined) {
    data.cityEncrypted = encryption.encrypt(fields.city, {
      ...baseAad,
      field: 'city',
    });
    data.cityHash = encryption.computeNullableBlindIndex(fields.city, {
      tenantId: 'platform',
      entity: 'school',
      field: 'city',
      normalization: 'text',
    });
  }

  if (fields.email !== undefined) {
    data.emailEncrypted = encryption.encryptNullable(fields.email, {
      ...baseAad,
      field: 'email',
    });
    data.emailHash = encryption.computeNullableBlindIndex(fields.email, {
      tenantId: 'platform',
      entity: 'school',
      field: 'email',
      normalization: 'email',
    });
  }

  if (fields.phone !== undefined) {
    data.phoneEncrypted = encryption.encryptNullable(fields.phone, {
      ...baseAad,
      field: 'phone',
    });
  }

  if (fields.address !== undefined) {
    data.addressEncrypted = encryption.encryptNullable(fields.address, {
      ...baseAad,
      field: 'address',
    });
  }

  return data;
}

export interface EncryptedUserColumns {
  id: string;
  emailEncrypted: string;
  fullNameEncrypted: string;
  phoneEncrypted?: string | null;
}

export function decryptUserFields(
  encryption: EncryptionService,
  row: EncryptedUserColumns,
): { email: string; fullName: string; phone: string | null } {
  const baseAad = { tenantId: 'platform', entity: 'user', recordId: row.id };

  return {
    email: encryption.decrypt(row.emailEncrypted, {
      ...baseAad,
      field: 'email',
    }),
    fullName: encryption.decrypt(row.fullNameEncrypted, {
      ...baseAad,
      field: 'fullName',
    }),
    phone: encryption.decryptNullable(row.phoneEncrypted, {
      ...baseAad,
      field: 'phone',
    }),
  };
}

export function buildUserEncryptionData(
  encryption: EncryptionService,
  userId: string,
  fields: {
    email: string;
    fullName: string;
    phone?: string | null;
  },
): {
  emailEncrypted: string;
  emailHash: string;
  fullNameEncrypted: string;
  phoneEncrypted?: string | null;
} {
  const baseAad = { tenantId: 'platform', entity: 'user', recordId: userId };
  const normalizedEmail = fields.email.trim().toLowerCase();

  return {
    emailEncrypted: encryption.encrypt(normalizedEmail, {
      ...baseAad,
      field: 'email',
    }),
    emailHash: encryption.computeBlindIndex(normalizedEmail, {
      tenantId: 'platform',
      entity: 'user',
      field: 'email',
      normalization: 'email',
    }),
    fullNameEncrypted: encryption.encrypt(fields.fullName, {
      ...baseAad,
      field: 'fullName',
    }),
    ...(fields.phone !== undefined
      ? {
          phoneEncrypted: encryption.encryptNullable(fields.phone, {
            ...baseAad,
            field: 'phone',
          }),
        }
      : {}),
  };
}
