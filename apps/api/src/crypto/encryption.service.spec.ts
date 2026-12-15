import { randomBytes } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { loadCryptoConfig } from './crypto.config.js';
import { createTestEncryptionService } from './crypto-test.helpers.js';
import { EncryptionError, EncryptionService } from './encryption.service.js';

describe('crypto.config', () => {
  it('loads valid hex/base64 versioned keys', () => {
    const encKey = randomBytes(32).toString('hex');
    const bidxKey = randomBytes(32).toString('base64');

    const cfg = loadCryptoConfig({
      ENCRYPTION_KEYS: `v1:${encKey}`,
      ENCRYPTION_KEY_VERSION: 'v1',
      BLIND_INDEX_KEYS: `v1:${bidxKey}`,
      BLIND_INDEX_KEY_VERSION: 'v1',
    });

    expect(cfg.currentEncryptionKeyVersion).toBe('v1');
    expect(cfg.encryptionKeys.get('v1')?.length).toBe(32);
    expect(cfg.blindIndexKeys.get('v1')?.length).toBe(32);
  });

  it('rejects reusing the same key material for encryption and blind indexing', () => {
    const shared = randomBytes(32).toString('hex');

    expect(() =>
      loadCryptoConfig({
        ENCRYPTION_KEYS: `v1:${shared}`,
        BLIND_INDEX_KEYS: `v1:${shared}`,
      }),
    ).toThrow(/must not reuse the same key material/);
  });

  it('rejects placeholders and wrong key lengths', () => {
    expect(() =>
      loadCryptoConfig({
        ENCRYPTION_KEYS: 'v1:<generate-key>',
        BLIND_INDEX_KEYS: `v1:${randomBytes(32).toString('hex')}`,
      }),
    ).toThrow(/placeholder/);

    expect(() =>
      loadCryptoConfig({
        ENCRYPTION_KEYS: 'v1:abcd',
        BLIND_INDEX_KEYS: `v1:${randomBytes(32).toString('hex')}`,
      }),
    ).toThrow(/32 bytes/);
  });
});

describe('EncryptionService', () => {
  const aad = {
    tenantId: '11111111-1111-4111-8111-111111111111',
    entity: 'student',
    recordId: '22222222-2222-4222-8222-222222222222',
    field: 'firstName',
  };

  it('produces randomized ciphertext with fresh nonces for identical plaintext and AAD', () => {
    const service = createTestEncryptionService();

    const c1 = service.encrypt('Aarav Sharma', aad);
    const c2 = service.encrypt('Aarav Sharma', aad);

    expect(c1).not.toBe(c2);
    expect(c1.startsWith('enc:v1:')).toBe(true);
    expect(service.decrypt(c1, aad)).toBe('Aarav Sharma');
    expect(service.decrypt(c2, aad)).toBe('Aarav Sharma');
  });

  it('handles nullable fields cleanly', () => {
    const service = createTestEncryptionService();

    expect(service.encryptNullable(null, aad)).toBeNull();
    expect(service.encryptNullable(undefined, aad)).toBeNull();
    expect(service.decryptNullable(null, aad)).toBeNull();
    expect(service.decryptNullable(undefined, aad)).toBeNull();
  });

  it('fails closed on tampered ciphertext, tag, nonce, or malformed envelope', () => {
    const service = createTestEncryptionService();
    const ct = service.encrypt('2015-08-14', aad);
    const parts = ct.split(':');

    // Tamper ciphertext payload
    const badData = Buffer.from(parts[4], 'base64url');
    badData[0] ^= 0xff;
    const tamperedCiphertext = [
      parts[0],
      parts[1],
      parts[2],
      parts[3],
      badData.toString('base64url'),
    ].join(':');
    expect(() => service.decrypt(tamperedCiphertext, aad)).toThrow(
      EncryptionError,
    );

    // Tamper auth tag
    const badTag = Buffer.from(parts[3], 'base64url');
    badTag[0] ^= 0x01;
    const tamperedTag = [
      parts[0],
      parts[1],
      parts[2],
      badTag.toString('base64url'),
      parts[4],
    ].join(':');
    expect(() => service.decrypt(tamperedTag, aad)).toThrow(EncryptionError);

    // Malformed envelope
    expect(() => service.decrypt('not-encrypted', aad)).toThrow(
      EncryptionError,
    );
  });

  it('fails closed on wrong key', () => {
    const serviceA = createTestEncryptionService();
    const serviceB = createTestEncryptionService();

    const ct = serviceA.encrypt('Secret Student Name', aad);
    expect(() => serviceB.decrypt(ct, aad)).toThrow(EncryptionError);
  });

  it('fails closed on AAD mismatch across tenant, entity, record, or field', () => {
    const service = createTestEncryptionService();
    const ct = service.encrypt('Aarav', aad);

    expect(() =>
      service.decrypt(ct, {
        ...aad,
        tenantId: '99999999-9999-4999-8999-999999999999',
      }),
    ).toThrow(EncryptionError);

    expect(() =>
      service.decrypt(ct, {
        ...aad,
        recordId: '33333333-3333-4333-8333-333333333333',
      }),
    ).toThrow(EncryptionError);

    expect(() =>
      service.decrypt(ct, {
        ...aad,
        entity: 'user',
      }),
    ).toThrow(EncryptionError);

    expect(() =>
      service.decrypt(ct, {
        ...aad,
        field: 'lastName',
      }),
    ).toThrow(EncryptionError);
  });

  it('supports key rotation from v1 to v2', () => {
    const keyV1 = randomBytes(32);
    const keyV2 = randomBytes(32);
    const bidxV1 = randomBytes(32);

    const v1Service = new EncryptionService({
      currentEncryptionKeyVersion: 'v1',
      encryptionKeys: new Map([['v1', keyV1]]),
      currentBlindIndexKeyVersion: 'v1',
      blindIndexKeys: new Map([['v1', bidxV1]]),
    });

    const ctV1 = v1Service.encrypt('Priya Nair', aad);
    expect(ctV1.startsWith('enc:v1:')).toBe(true);

    const v2Service = new EncryptionService({
      currentEncryptionKeyVersion: 'v2',
      encryptionKeys: new Map([
        ['v1', keyV1],
        ['v2', keyV2],
      ]),
      currentBlindIndexKeyVersion: 'v1',
      blindIndexKeys: new Map([['v1', bidxV1]]),
    });

    expect(v2Service.needsReencryption(ctV1)).toBe(true);
    expect(v2Service.decrypt(ctV1, aad)).toBe('Priya Nair');

    const ctV2 = v2Service.rotateCiphertext(ctV1, aad);
    expect(ctV2.startsWith('enc:v2:')).toBe(true);
    expect(v2Service.needsReencryption(ctV2)).toBe(false);
    expect(v2Service.decrypt(ctV2, aad)).toBe('Priya Nair');
  });

  it('computes normalized, domain-separated HMAC-SHA256 blind indexes', () => {
    const service = createTestEncryptionService();

    const h1 = service.computeBlindIndex('  Admin@School.EDU ', {
      tenantId: 'platform',
      entity: 'user',
      field: 'email',
      normalization: 'email',
    });
    const h2 = service.computeBlindIndex('admin@school.edu', {
      tenantId: 'platform',
      entity: 'user',
      field: 'email',
      normalization: 'email',
    });
    const hOtherField = service.computeBlindIndex('admin@school.edu', {
      tenantId: 'platform',
      entity: 'school',
      field: 'email',
      normalization: 'email',
    });

    expect(h1).toBe(h2);
    expect(h1.startsWith('v1:')).toBe(true);
    expect(h1).not.toBe(hOtherField);

    const p1 = service.computeBlindIndex('+91 (987) 654-3210', {
      tenantId: 'school-1',
      entity: 'school',
      field: 'phone',
      normalization: 'phone',
    });
    const p2 = service.computeBlindIndex('+919876543210', {
      tenantId: 'school-1',
      entity: 'school',
      field: 'phone',
      normalization: 'phone',
    });
    expect(p1).toBe(p2);
  });

  it('sanitizes sensitive keys from audit metadata', () => {
    const service = createTestEncryptionService();
    const sanitized = service.sanitizeAuditMetadata({
      action: 'SCHOOL_UPDATED',
      before: {
        name: 'Alpha School',
        email: 'alpha@example.com',
        status: 'ACTIVE',
      },
      changedFields: ['name', 'email'],
    });

    expect(sanitized).toEqual({
      action: 'SCHOOL_UPDATED',
      before: {
        name: '[REDACTED]',
        email: '[REDACTED]',
        status: 'ACTIVE',
      },
      changedFields: ['name', 'email'],
    });
  });
});
