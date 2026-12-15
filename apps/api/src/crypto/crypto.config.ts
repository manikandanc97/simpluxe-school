export const CRYPTO_CONFIG = Symbol('CRYPTO_CONFIG');

export interface CryptoConfig {
  currentEncryptionKeyVersion: string;
  encryptionKeys: Map<string, Buffer>;
  currentBlindIndexKeyVersion: string;
  blindIndexKeys: Map<string, Buffer>;
}

const KEY_BYTE_LENGTH = 32; // 256 bits for AES-256-GCM and HMAC-SHA256
const VERSION_REGEX = /^v[0-9]+$/;

function assertNoPlaceholder(name: string, value: string): void {
  if (value.includes('<') && value.includes('>')) {
    throw new Error(
      `Environment variable ${name} contains an unreplaced placeholder`,
    );
  }
}

function decodeKeyMaterial(name: string, version: string, rawKey: string): Buffer {
  const trimmed = rawKey.trim();
  let buf: Buffer;

  if (/^[0-9a-fA-F]{64}$/.test(trimmed)) {
    buf = Buffer.from(trimmed, 'hex');
  } else {
    buf = Buffer.from(trimmed, 'base64');
  }

  if (buf.length !== KEY_BYTE_LENGTH) {
    throw new Error(
      `Environment variable ${name} key "${version}" must decode to exactly ${KEY_BYTE_LENGTH} bytes (256 bits)`,
    );
  }

  return buf;
}

export function parseKeyring(
  name: string,
  rawValue: string | undefined,
): Map<string, Buffer> {
  if (!rawValue || rawValue.trim().length === 0) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  assertNoPlaceholder(name, rawValue);

  const keyring = new Map<string, Buffer>();
  const entries = rawValue
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  if (entries.length === 0) {
    throw new Error(`Environment variable ${name} must contain at least one versioned key`);
  }

  for (const entry of entries) {
    const colonIdx = entry.indexOf(':');
    if (colonIdx <= 0 || colonIdx === entry.length - 1) {
      throw new Error(
        `Environment variable ${name} entries must use "<version>:<hex-or-base64-key>" format`,
      );
    }

    const version = entry.slice(0, colonIdx).trim();
    const secret = entry.slice(colonIdx + 1).trim();

    if (!VERSION_REGEX.test(version)) {
      throw new Error(
        `Invalid key version "${version}" in ${name}; expected format like "v1", "v2"`,
      );
    }
    if (keyring.has(version)) {
      throw new Error(`Duplicate key version "${version}" in ${name}`);
    }

    keyring.set(version, decodeKeyMaterial(name, version, secret));
  }

  return keyring;
}

export function loadCryptoConfig(
  env: Record<string, unknown> = process.env,
): CryptoConfig {
  const rawEncryptionKeys =
    typeof env.ENCRYPTION_KEYS === 'string' ? env.ENCRYPTION_KEYS : undefined;
  const rawBlindIndexKeys =
    typeof env.BLIND_INDEX_KEYS === 'string' ? env.BLIND_INDEX_KEYS : undefined;

  const encryptionKeys = parseKeyring('ENCRYPTION_KEYS', rawEncryptionKeys);
  const blindIndexKeys = parseKeyring('BLIND_INDEX_KEYS', rawBlindIndexKeys);

  const currentEncryptionKeyVersion =
    typeof env.ENCRYPTION_KEY_VERSION === 'string' &&
    env.ENCRYPTION_KEY_VERSION.trim().length > 0
      ? env.ENCRYPTION_KEY_VERSION.trim()
      : 'v1';

  const currentBlindIndexKeyVersion =
    typeof env.BLIND_INDEX_KEY_VERSION === 'string' &&
    env.BLIND_INDEX_KEY_VERSION.trim().length > 0
      ? env.BLIND_INDEX_KEY_VERSION.trim()
      : 'v1';

  if (!encryptionKeys.has(currentEncryptionKeyVersion)) {
    throw new Error(
      `ENCRYPTION_KEY_VERSION "${currentEncryptionKeyVersion}" is not present in ENCRYPTION_KEYS`,
    );
  }

  if (!blindIndexKeys.has(currentBlindIndexKeyVersion)) {
    throw new Error(
      `BLIND_INDEX_KEY_VERSION "${currentBlindIndexKeyVersion}" is not present in BLIND_INDEX_KEYS`,
    );
  }

  // Enforce strict cryptographic separation between encryption keys and blind-index keys.
  for (const [encVer, encKey] of encryptionKeys.entries()) {
    for (const [bidxVer, bidxKey] of blindIndexKeys.entries()) {
      if (encKey.equals(bidxKey)) {
        throw new Error(
          `ENCRYPTION_KEYS (${encVer}) and BLIND_INDEX_KEYS (${bidxVer}) must not reuse the same key material`,
        );
      }
    }
  }

  return {
    currentEncryptionKeyVersion,
    encryptionKeys,
    currentBlindIndexKeyVersion,
    blindIndexKeys,
  };
}

export function validateCryptoEnv(
  env: Record<string, unknown>,
): Record<string, unknown> {
  loadCryptoConfig(env);
  return env;
}
