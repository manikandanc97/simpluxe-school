import { type SupabaseClient, type SupportedStorage } from '@supabase/supabase-js';
import { type SupabaseAuthConfig } from './supabase-auth.config.js';
export declare class SupabaseClientsService {
    private readonly url;
    private readonly publishableKey;
    private readonly publicClient;
    private readonly adminClient;
    constructor(config: SupabaseAuthConfig);
    createIsolatedAuthClient(): SupabaseClient;
    createIsolatedPkceClient(storage: SupportedStorage): SupabaseClient;
    getPublicClient(): SupabaseClient;
    getAdminClient(): SupabaseClient;
}
