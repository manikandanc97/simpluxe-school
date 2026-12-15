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

  it('persists the PKCE code verifier into the provided isolated storage', async () => {
    const service = new SupabaseClientsService(config);
    const store = new Map<string, string>();
    const pkceClient = service.createIsolatedPkceClient({
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => {
        store.set(key, value);
      },
      removeItem: (key) => {
        store.delete(key);
      },
    });

    const { data, error } = await pkceClient.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: 'http://localhost:3000/api/auth/oauth/google/callback',
        skipBrowserRedirect: true,
      },
    });

    expect(error).toBeNull();
    expect(data?.url).toContain('code_challenge=');
    expect(store.size).toBeGreaterThan(0);
  });
});
