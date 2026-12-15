import { type CryptoConfig } from './crypto.config.js';
export interface AadContext {
    tenantId: string;
    entity: string;
    recordId: string;
    field: string;
}
export type BlindIndexNormalization = 'email' | 'code' | 'phone' | 'text' | 'exact';
export declare class EncryptionError extends Error {
    constructor(message: string);
}
export declare class EncryptionService {
    private readonly config;
    constructor(config: CryptoConfig);
    getCurrentKeyVersion(): string;
    getCurrentBlindIndexKeyVersion(): string;
    buildAad(ctx: AadContext): Buffer;
    encrypt(plaintext: string, aadContext: AadContext): string;
    encryptNullable(plaintext: string | null | undefined, aadContext: AadContext): string | null;
    decrypt(ciphertext: string, aadContext: AadContext): string;
    decryptNullable(ciphertext: string | null | undefined, aadContext: AadContext): string | null;
    needsReencryption(ciphertext: string): boolean;
    rotateCiphertext(ciphertext: string, aadContext: AadContext): string;
    normalizeForBlindIndex(value: string, mode: BlindIndexNormalization): string;
    computeBlindIndex(value: string, context: {
        tenantId: string;
        entity: string;
        field: string;
        normalization: BlindIndexNormalization;
        keyVersion?: string;
    }): string;
    computeNullableBlindIndex(value: string | null | undefined, context: {
        tenantId: string;
        entity: string;
        field: string;
        normalization: BlindIndexNormalization;
        keyVersion?: string;
    }): string | null;
    sanitizeAuditMetadata(metadata: Record<string, unknown>): Record<string, unknown>;
}
