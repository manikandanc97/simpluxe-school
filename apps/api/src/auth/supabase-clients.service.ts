import { Inject, Injectable } from '@nestjs/common';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  SUPABASE_AUTH_CONFIG,
  type SupabaseAuthConfig,
} from './supabase-auth.config.js';

const SERVER_ONLY_AUTH_OPTIONS = {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
} as const;

@Injectable()
export class SupabaseClientsService {
  private readonly url: string;
  private readonly publishableKey: string;
  private readonly publicClient: SupabaseClient;
  private readonly adminClient: SupabaseClient;

  constructor(
    @Inject(SUPABASE_AUTH_CONFIG)
    config: SupabaseAuthConfig,
  ) {
    this.url = config.url;
    this.publishableKey = config.publishableKey;
    this.publicClient = createClient(
      config.url,
      config.publishableKey,
      SERVER_ONLY_AUTH_OPTIONS,
    );
    this.adminClient = createClient(
      config.url,
      config.serviceRoleKey,
      SERVER_ONLY_AUTH_OPTIONS,
    );
  }

  /**
   * Returns a fresh, request-isolated Supabase Auth client so concurrent
   * login/refresh requests never share or mutate session state.
   */
  createIsolatedAuthClient(): SupabaseClient {
    return createClient(
      this.url,
      this.publishableKey,
      SERVER_ONLY_AUTH_OPTIONS,
    );
  }

  getPublicClient(): SupabaseClient {
    return this.publicClient;
  }

  getAdminClient(): SupabaseClient {
    return this.adminClient;
  }
}
