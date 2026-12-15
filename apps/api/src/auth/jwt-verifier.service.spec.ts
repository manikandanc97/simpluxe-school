import { UnauthorizedException } from '@nestjs/common';
import {
  SignJWT,
  createLocalJWKSet,
  exportJWK,
  generateKeyPair,
  type JWTVerifyGetKey,
} from 'jose';
import { JwtVerifierService } from './jwt-verifier.service.js';
import type { SupabaseAuthConfig } from './supabase-auth.config.js';

describe('JwtVerifierService', () => {
  const config: SupabaseAuthConfig = {
    url: 'https://example.supabase.co',
    publishableKey: 'sb_publishable_test_key',
    serviceRoleKey: 'sb_secret_test_key',
    jwtIssuer: 'https://example.supabase.co/auth/v1',
    jwtAudience: 'authenticated',
    jwksUri: 'https://example.supabase.co/auth/v1/.well-known/jwks.json',
  };

  let privateKey: CryptoKey;
  let otherPrivateKey: CryptoKey;
  let jwksResolver: JWTVerifyGetKey;
  let verifier: JwtVerifierService;

  beforeAll(async () => {
    const mainPair = await generateKeyPair('ES256');
    privateKey = mainPair.privateKey;
    const publicJwk = await exportJWK(mainPair.publicKey);
    publicJwk.kid = 'test-es256-kid';
    publicJwk.alg = 'ES256';
    publicJwk.use = 'sig';

    const otherPair = await generateKeyPair('ES256');
    otherPrivateKey = otherPair.privateKey;

    jwksResolver = createLocalJWKSet({
      keys: [publicJwk],
    });
    verifier = new JwtVerifierService(config, jwksResolver);
  });

  async function signToken(
    claims: Record<string, unknown>,
    options?: {
      alg?: string;
      kid?: string;
      key?: CryptoKey | Uint8Array;
      exp?: string | number;
      issuer?: string;
      audience?: string;
      subject?: string;
    },
  ): Promise<string> {
    const builder = new SignJWT(claims)
      .setProtectedHeader({
        alg: options?.alg ?? 'ES256',
        ...(options?.kid !== undefined ? { kid: options.kid } : { kid: 'test-es256-kid' }),
      })
      .setIssuedAt()
      .setExpirationTime(options?.exp ?? '5m')
      .setIssuer(options?.issuer ?? config.jwtIssuer)
      .setAudience(options?.audience ?? config.jwtAudience);

    if (options?.subject !== undefined) {
      if (options.subject.length > 0) {
        builder.setSubject(options.subject);
      }
    } else {
      builder.setSubject('user-123');
    }

    return builder.sign(options?.key ?? privateKey);
  }

  it('verifies a valid ES256 token and maps AuthenticatedUser exclusively from claims', async () => {
    const token = await signToken({
      email: 'teacher@school.edu',
      role: 'authenticated',
      session_id: 'session-abc',
      aal: 'aal1',
      app_metadata: { provider: 'email', platform_role: 'staff' },
      user_metadata: { full_name: 'Should Not Become Auth Role' },
    });

    const user = await verifier.verifyAccessToken(token);

    expect(user.userId).toBe('user-123');
    expect(user.email).toBe('teacher@school.edu');
    expect(user.role).toBe('authenticated');
    expect(user.sessionId).toBe('session-abc');
    expect(user.aal).toBe('aal1');
    expect(user.appMetadata).toEqual({
      provider: 'email',
      platform_role: 'staff',
    });
    expect(user.claims.sub).toBe('user-123');
    expect(user.claims.iss).toBe(config.jwtIssuer);
  });

  it('rejects empty or malformed tokens with UnauthorizedException', async () => {
    await expect(verifier.verifyAccessToken('')).rejects.toThrow(
      UnauthorizedException,
    );
    await expect(verifier.verifyAccessToken('not-a-jwt')).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('rejects expired tokens', async () => {
    const expiredToken = await signToken({}, { exp: '-10s' });
    await expect(verifier.verifyAccessToken(expiredToken)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('rejects tokens with wrong issuer', async () => {
    const token = await signToken(
      {},
      { issuer: 'https://evil.supabase.co/auth/v1' },
    );
    await expect(verifier.verifyAccessToken(token)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('rejects tokens with wrong audience', async () => {
    const token = await signToken({}, { audience: 'anon' });
    await expect(verifier.verifyAccessToken(token)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('rejects tokens missing subject', async () => {
    const token = await signToken({}, { subject: '' });
    await expect(verifier.verifyAccessToken(token)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('rejects tokens signed with non-ES256 algorithms such as HS256', async () => {
    const hsSecret = new TextEncoder().encode('super-secret-hs256-key-32-bytes!');
    const hsToken = await signToken(
      {},
      { alg: 'HS256', key: hsSecret, kid: undefined },
    );
    await expect(verifier.verifyAccessToken(hsToken)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('rejects tokens signed with an untrusted ES256 key', async () => {
    const token = await signToken({}, { key: otherPrivateKey });
    await expect(verifier.verifyAccessToken(token)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('rejects tokens with an unknown kid', async () => {
    const token = await signToken({}, { kid: 'unknown-kid' });
    await expect(verifier.verifyAccessToken(token)).rejects.toThrow(
      UnauthorizedException,
    );
  });
});
