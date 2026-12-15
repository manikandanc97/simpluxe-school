import {
  createCipheriv,
  createDecipheriv,
  createHmac,
  randomBytes,
} from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { CRYPTO_CONFIG, type CryptoConfig } from './crypto.config.js';

const CIPHERTEXT_PREFIX = 'enc';
const AES_ALGORITHM = 'aes-256-gcm';
const GCM_NONCE_BYTES = 12;
const GCM_TAG_BYTES = 16;

export interface AadContext {
  /** School UUID for tenant-scoped rows, or 'platform' for global/platform records. */
  tenantId: string;
  /** Logical entity/table name (e.g. 'school', 'user', 'student', 'student_enrollment'). */
  entity: string;
  /** Primary key UUID of the record. */
  recordId: string;
  /** Logical field name (e.g. 'email', 'firstName', 'dateOfBirth'). */
  field: string;
}

export type BlindIndexNormalization =
  | 'email'
  | 'code'
  | 'phone'
  | 'text'
  | 'exact';

export class EncryptionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EncryptionError';
  }
}

const SENSITIVE_AUDIT_KEYS = new Set([
  'email',
  'phone',
  'address',
  'fullName',
  'full_name',
  'firstName',
  'first_name',
  'lastName',
  'last_name',
  'dateOfBirth',
  'date_of_birth',
  'dob',
  'admissionNo',
  'admission_no',
  'rollNumber',
  'roll_number',
  'name',
  'city',
  'password',
  'accessToken',
  'refreshToken',
  'secret',
]);

@Injectable()
export class EncryptionService {
  constructor(
    @Inject(CRYPTO_CONFIG)
    private readonly config: CryptoConfig,
  ) {}

  getCurrentKeyVersion(): string {
    return this.config.currentEncryptionKeyVersion;
  }

  getCurrentBlindIndexKeyVersion(): string {
    return this.config.currentBlindIndexKeyVersion;
  }

  /**
   * Builds canonical Additional Authenticated Data (AAD) binding ciphertext
   * to tenant, entity, record ID, and field name.
   */
  buildAad(ctx: AadContext): Buffer {
    const tenantId = ctx.tenantId.trim();
    const entity = ctx.entity.trim();
    const recordId = ctx.recordId.trim();
    const field = ctx.field.trim();

    if (!tenantId || !entity || !recordId || !field) {
      throw new EncryptionError(
        'AAD context requires non-empty tenantId, entity, recordId, and field',
      );
    }

    return Buffer.from(
      `simpluxe|v1|tenant:${tenantId}|entity:${entity}|record:${recordId}|field:${field}`,
      'utf8',
    );
  }

  /**
   * Encrypts a UTF-8 string using AES-256-GCM with a fresh 96-bit CSPRNG nonce
   * and AAD binding. Output format:
   * enc:<version>:<nonceB64Url>:<tagB64Url>:<ciphertextB64Url>
   */
  encrypt(plaintext: string, aadContext: AadContext): string {
    if (typeof plaintext !== 'string') {
      throw new EncryptionError('Plaintext must be a string');
    }

    const version = this.config.currentEncryptionKeyVersion;
    const key = this.config.encryptionKeys.get(version);
    if (!key) {
      throw new EncryptionError(`Missing encryption key for version "${version}"`);
    }

    const nonce = randomBytes(GCM_NONCE_BYTES);
    const aad = this.buildAad(aadContext);

    const cipher = createCipheriv(AES_ALGORITHM, key, nonce, {
      authTagLength: GCM_TAG_BYTES,
    });
    cipher.setAAD(aad);

    const encrypted = Buffer.concat([
      cipher.update(plaintext, 'utf8'),
      cipher.final(),
    ]);
    const authTag = cipher.getAuthTag();

    return [
      CIPHERTEXT_PREFIX,
      version,
      nonce.toString('base64url'),
      authTag.toString('base64url'),
      encrypted.toString('base64url'),
    ].join(':');
  }

  encryptNullable(
    plaintext: string | null | undefined,
    aadContext: AadContext,
  ): string | null {
    if (plaintext === null || plaintext === undefined) {
      return null;
    }
    return this.encrypt(plaintext, aadContext);
  }

  /**
   * Fail-closed decryption: verifies format, key version, nonce/tag lengths,
   * AAD binding, and GCM authentication tag. Throws EncryptionError on any failure.
   */
  decrypt(ciphertext: string, aadContext: AadContext): string {
    if (typeof ciphertext !== 'string' || ciphertext.length === 0) {
      throw new EncryptionError('Ciphertext must be a non-empty string');
    }

    const parts = ciphertext.split(':');
    if (parts.length !== 5 || parts[0] !== CIPHERTEXT_PREFIX) {
      throw new EncryptionError('Malformed ciphertext envelope');
    }

    const [, version, nonceB64, tagB64, dataB64] = parts;
    const key = this.config.encryptionKeys.get(version);
    if (!key) {
      throw new EncryptionError(`Unknown encryption key version "${version}"`);
    }

    const nonce = Buffer.from(nonceB64, 'base64url');
    const authTag = Buffer.from(tagB64, 'base64url');
    const encrypted = Buffer.from(dataB64, 'base64url');

    if (nonce.length !== GCM_NONCE_BYTES) {
      throw new EncryptionError('Invalid GCM nonce length');
    }
    if (authTag.length !== GCM_TAG_BYTES) {
      throw new EncryptionError('Invalid GCM authentication tag length');
    }

    const aad = this.buildAad(aadContext);

    try {
      const decipher = createDecipheriv(AES_ALGORITHM, key, nonce, {
        authTagLength: GCM_TAG_BYTES,
      });
      decipher.setAuthTag(authTag);
      decipher.setAAD(aad);

      const decrypted = Buffer.concat([
        decipher.update(encrypted),
        decipher.final(),
      ]);
      return decrypted.toString('utf8');
    } catch {
      throw new EncryptionError(
        'Ciphertext authentication or decryption failed',
      );
    }
  }

  decryptNullable(
    ciphertext: string | null | undefined,
    aadContext: AadContext,
  ): string | null {
    if (ciphertext === null || ciphertext === undefined) {
      return null;
    }
    return this.decrypt(ciphertext, aadContext);
  }

  /**
   * Returns true if the ciphertext was encrypted with an older key version
   * and should be re-encrypted with the current active key version.
   */
  needsReencryption(ciphertext: string): boolean {
    const parts = ciphertext.split(':');
    if (parts.length !== 5 || parts[0] !== CIPHERTEXT_PREFIX) {
      throw new EncryptionError('Malformed ciphertext envelope');
    }
    return parts[1] !== this.config.currentEncryptionKeyVersion;
  }

  rotateCiphertext(ciphertext: string, aadContext: AadContext): string {
    const plaintext = this.decrypt(ciphertext, aadContext);
    return this.encrypt(plaintext, aadContext);
  }

  /**
   * Normalizes a value before blind-index hashing to support consistent
   * exact-match lookups and uniqueness checks without exposing plaintext.
   */
  normalizeForBlindIndex(
    value: string,
    mode: BlindIndexNormalization,
  ): string {
    const trimmed = value.trim();
    switch (mode) {
      case 'email':
      case 'code':
        return trimmed.toLowerCase();
      case 'phone': {
        const hasPlus = trimmed.startsWith('+');
        const digits = trimmed.replace(/\D/g, '');
        return hasPlus ? `+${digits}` : digits;
      }
      case 'text':
        return trimmed.toLowerCase().replace(/\s+/g, ' ');
      case 'exact':
        return trimmed;
    }
  }

  /**
   * Computes a domain-separated, keyed HMAC-SHA256 blind index using the
   * dedicated blind-index key (strictly separate from encryption keys).
   */
  computeBlindIndex(
    value: string,
    context: {
      tenantId: string;
      entity: string;
      field: string;
      normalization: BlindIndexNormalization;
      keyVersion?: string;
    },
  ): string {
    const version =
      context.keyVersion ?? this.config.currentBlindIndexKeyVersion;
    const key = this.config.blindIndexKeys.get(version);
    if (!key) {
      throw new EncryptionError(
        `Missing blind-index key for version "${version}"`,
      );
    }

    const normalized = this.normalizeForBlindIndex(value, context.normalization);
    if (!normalized) {
      throw new EncryptionError(
        'Cannot compute blind index for empty normalized value',
      );
    }

    const domainInput = `bidx|${version}|tenant:${context.tenantId.trim()}|entity:${context.entity.trim()}|field:${context.field.trim()}|${normalized}`;
    const digest = createHmac('sha256', key).update(domainInput, 'utf8').digest('hex');

    return `${version}:${digest}`;
  }

  computeNullableBlindIndex(
    value: string | null | undefined,
    context: {
      tenantId: string;
      entity: string;
      field: string;
      normalization: BlindIndexNormalization;
      keyVersion?: string;
    },
  ): string | null {
    if (value === null || value === undefined || value.trim().length === 0) {
      return null;
    }
    return this.computeBlindIndex(value, context);
  }

  /**
   * Strips sensitive PII keys from audit metadata objects so plaintext
   * personal information is never persisted in app.audit_logs.
   */
  sanitizeAuditMetadata(
    metadata: Record<string, unknown>,
  ): Record<string, unknown> {
    const sanitized: Record<string, unknown> = {};

    for (const [key, value] of Object.entries(metadata)) {
      if (SENSITIVE_AUDIT_KEYS.has(key)) {
        sanitized[key] = '[REDACTED]';
        continue;
      }

      if (value && typeof value === 'object' && !Array.isArray(value)) {
        sanitized[key] = this.sanitizeAuditMetadata(
          value as Record<string, unknown>,
        );
      } else {
        sanitized[key] = value;
      }
    }

    return sanitized;
  }
}
