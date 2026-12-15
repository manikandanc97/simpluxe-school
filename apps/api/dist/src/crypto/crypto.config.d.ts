export declare const CRYPTO_CONFIG: unique symbol;
export interface CryptoConfig {
    currentEncryptionKeyVersion: string;
    encryptionKeys: Map<string, Buffer>;
    currentBlindIndexKeyVersion: string;
    blindIndexKeys: Map<string, Buffer>;
}
export declare function parseKeyring(name: string, rawValue: string | undefined): Map<string, Buffer>;
export declare function loadCryptoConfig(env?: Record<string, unknown>): CryptoConfig;
export declare function validateCryptoEnv(env: Record<string, unknown>): Record<string, unknown>;
