import { SupabaseClientsService } from './supabase-clients.service.js';
import type { SupabaseAuthConfig } from './supabase-auth.config.js';

describe('SupabaseClientsService', () => {
  const config: SupabaseAuthConfig = {
    url: 'https://example.supabase.co',
    publishableKey: 'sb_publishable_test_key',
    serviceRoleKey: 'sb_secret_test_key',
    jwtIssuer: 'https://example.supabase.co/auth/v1',
    jwtAudience: 'authenticated',
    jwksUri: 'https://example.supabase.co/auth/v1/.well-known/jwks.json',
  };

  it('initializes distinct server-only public and admin Supabase clients', () => {
    const service = new SupabaseClientsService(config);
    const publicClient = service.getPublicClient();
    const adminClient = service.getAdminClient();

    expect(publicClient).toBeDefined();
    expect(adminClient).toBeDefined();
    expect(publicClient).not.toBe(adminClient);
    expect(publicClient.auth).toBeDefined();
    expect(adminClient.auth).toBeDefined();
  });
});
