var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { createCipheriv, createDecipheriv, createHmac, randomBytes, } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { CRYPTO_CONFIG } from './crypto.config.js';
const CIPHERTEXT_PREFIX = 'enc';
const AES_ALGORITHM = 'aes-256-gcm';
const GCM_NONCE_BYTES = 12;
const GCM_TAG_BYTES = 16;
export class EncryptionError extends Error {
    constructor(message) {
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
let EncryptionService = class EncryptionService {
    config;
    constructor(config) {
        this.config = config;
    }
    getCurrentKeyVersion() {
        return this.config.currentEncryptionKeyVersion;
    }
    getCurrentBlindIndexKeyVersion() {
        return this.config.currentBlindIndexKeyVersion;
    }
    buildAad(ctx) {
        const tenantId = ctx.tenantId.trim();
        const entity = ctx.entity.trim();
        const recordId = ctx.recordId.trim();
        const field = ctx.field.trim();
        if (!tenantId || !entity || !recordId || !field) {
            throw new EncryptionError('AAD context requires non-empty tenantId, entity, recordId, and field');
        }
        return Buffer.from(`simpluxe|v1|tenant:${tenantId}|entity:${entity}|record:${recordId}|field:${field}`, 'utf8');
    }
    encrypt(plaintext, aadContext) {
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
    encryptNullable(plaintext, aadContext) {
        if (plaintext === null || plaintext === undefined) {
            return null;
        }
        return this.encrypt(plaintext, aadContext);
    }
    decrypt(ciphertext, aadContext) {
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
        }
        catch {
            throw new EncryptionError('Ciphertext authentication or decryption failed');
        }
    }
    decryptNullable(ciphertext, aadContext) {
        if (ciphertext === null || ciphertext === undefined) {
            return null;
        }
        return this.decrypt(ciphertext, aadContext);
    }
    needsReencryption(ciphertext) {
        const parts = ciphertext.split(':');
        if (parts.length !== 5 || parts[0] !== CIPHERTEXT_PREFIX) {
            throw new EncryptionError('Malformed ciphertext envelope');
        }
        return parts[1] !== this.config.currentEncryptionKeyVersion;
    }
    rotateCiphertext(ciphertext, aadContext) {
        const plaintext = this.decrypt(ciphertext, aadContext);
        return this.encrypt(plaintext, aadContext);
    }
    normalizeForBlindIndex(value, mode) {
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
    computeBlindIndex(value, context) {
        const version = context.keyVersion ?? this.config.currentBlindIndexKeyVersion;
        const key = this.config.blindIndexKeys.get(version);
        if (!key) {
            throw new EncryptionError(`Missing blind-index key for version "${version}"`);
        }
        const normalized = this.normalizeForBlindIndex(value, context.normalization);
        if (!normalized) {
            throw new EncryptionError('Cannot compute blind index for empty normalized value');
        }
        const domainInput = `bidx|${version}|tenant:${context.tenantId.trim()}|entity:${context.entity.trim()}|field:${context.field.trim()}|${normalized}`;
        const digest = createHmac('sha256', key).update(domainInput, 'utf8').digest('hex');
        return `${version}:${digest}`;
    }
    computeNullableBlindIndex(value, context) {
        if (value === null || value === undefined || value.trim().length === 0) {
            return null;
        }
        return this.computeBlindIndex(value, context);
    }
    sanitizeAuditMetadata(metadata) {
        const sanitized = {};
        for (const [key, value] of Object.entries(metadata)) {
            if (SENSITIVE_AUDIT_KEYS.has(key)) {
                sanitized[key] = '[REDACTED]';
                continue;
            }
            if (value && typeof value === 'object' && !Array.isArray(value)) {
                sanitized[key] = this.sanitizeAuditMetadata(value);
            }
            else {
                sanitized[key] = value;
            }
        }
        return sanitized;
    }
};
EncryptionService = __decorate([
    Injectable(),
    __param(0, Inject(CRYPTO_CONFIG)),
    __metadata("design:paramtypes", [Object])
], EncryptionService);
export { EncryptionService };
//# sourceMappingURL=encryption.service.js.map