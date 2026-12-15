import { ConfigService } from '@nestjs/config';
import {
  loadSupabaseAuthConfig,
  validateSupabaseEnv,
} from './supabase-auth.config.js';

describe('supabase-auth.config', () => {
  const validEnv = {
    SUPABASE_URL: 'https://example.supabase.co/',
    SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test_key',
    SUPABASE_SERVICE_ROLE_KEY: 'sb_secret_test_key',
    SUPABASE_JWT_ISSUER: 'https://example.supabase.co/auth/v1/',
    SUPABASE_JWT_AUDIENCE: 'authenticated',
  };

  it('validates a complete Supabase environment configuration', () => {
    expect(validateSupabaseEnv({ ...validEnv })).toEqual(validEnv);
  });

  it('rejects missing required environment variables without leaking secrets', () => {
    const { SUPABASE_SERVICE_ROLE_KEY: _, ...missingSecret } = validEnv;
    expect(() => validateSupabaseEnv(missingSecret)).toThrow(
      'Missing required environment variable: SUPABASE_SERVICE_ROLE_KEY',
    );
  });

  it('rejects placeholder values without exposing the value', () => {
    expect(() =>
      validateSupabaseEnv({
        ...validEnv,
        SUPABASE_PUBLISHABLE_KEY: '<supabase-publishable-or-anon-key>',
      }),
    ).toThrow(
      'Environment variable SUPABASE_PUBLISHABLE_KEY contains an unreplaced placeholder',
    );
  });

  it('rejects invalid URLs for SUPABASE_URL and SUPABASE_JWT_ISSUER', () => {
    expect(() =>
      validateSupabaseEnv({
        ...validEnv,
        SUPABASE_URL: 'not-a-url',
      }),
    ).toThrow('Environment variable SUPABASE_URL must be a valid URL');

    expect(() =>
      validateSupabaseEnv({
        ...validEnv,
        SUPABASE_JWT_ISSUER: 'ftp://example.supabase.co/auth/v1',
      }),
    ).toThrow(
      'Environment variable SUPABASE_JWT_ISSUER must use http or https protocol',
    );
  });

  it('loads normalized config and derives the JWKS URI from issuer', () => {
    const configService = new ConfigService(validEnv);
    const config = loadSupabaseAuthConfig(configService);

    expect(config).toEqual({
      url: 'https://example.supabase.co',
      publishableKey: 'sb_publishable_test_key',
      serviceRoleKey: 'sb_secret_test_key',
      jwtIssuer: 'https://example.supabase.co/auth/v1',
      jwtAudience: 'authenticated',
      jwksUri: 'https://example.supabase.co/auth/v1/.well-known/jwks.json',
    });
  });
});
