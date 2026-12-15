export const SUPABASE_AUTH_CONFIG = Symbol('SUPABASE_AUTH_CONFIG');
const REQUIRED_ENV_KEYS = [
    'SUPABASE_URL',
    'SUPABASE_PUBLISHABLE_KEY',
    'SUPABASE_SERVICE_ROLE_KEY',
    'SUPABASE_JWT_ISSUER',
    'SUPABASE_JWT_AUDIENCE',
];
function readRequiredString(env, key) {
    const raw = env[key];
    if (typeof raw !== 'string' || raw.trim().length === 0) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
    const value = raw.trim();
    if (value.includes('<') && value.includes('>')) {
        throw new Error(`Environment variable ${key} contains an unreplaced placeholder`);
    }
    return value;
}
function assertHttpUrl(value, key) {
    let parsed;
    try {
        parsed = new URL(value);
    }
    catch {
        throw new Error(`Environment variable ${key} must be a valid URL`);
    }
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        throw new Error(`Environment variable ${key} must use http or https protocol`);
    }
    return parsed.toString().replace(/\/+$/, '');
}
export function validateSupabaseEnv(env) {
    for (const key of REQUIRED_ENV_KEYS) {
        const value = readRequiredString(env, key);
        if (key === 'SUPABASE_URL' || key === 'SUPABASE_JWT_ISSUER') {
            assertHttpUrl(value, key);
        }
    }
    return env;
}
export function loadSupabaseAuthConfig(configService) {
    const url = assertHttpUrl(readRequiredString({ SUPABASE_URL: configService.get('SUPABASE_URL') }, 'SUPABASE_URL'), 'SUPABASE_URL');
    const publishableKey = readRequiredString({
        SUPABASE_PUBLISHABLE_KEY: configService.get('SUPABASE_PUBLISHABLE_KEY'),
    }, 'SUPABASE_PUBLISHABLE_KEY');
    const serviceRoleKey = readRequiredString({
        SUPABASE_SERVICE_ROLE_KEY: configService.get('SUPABASE_SERVICE_ROLE_KEY'),
    }, 'SUPABASE_SERVICE_ROLE_KEY');
    const jwtIssuer = assertHttpUrl(readRequiredString({ SUPABASE_JWT_ISSUER: configService.get('SUPABASE_JWT_ISSUER') }, 'SUPABASE_JWT_ISSUER'), 'SUPABASE_JWT_ISSUER');
    const jwtAudience = readRequiredString({
        SUPABASE_JWT_AUDIENCE: configService.get('SUPABASE_JWT_AUDIENCE'),
    }, 'SUPABASE_JWT_AUDIENCE');
    const jwksUri = `${jwtIssuer}/.well-known/jwks.json`;
    return {
        url,
        publishableKey,
        serviceRoleKey,
        jwtIssuer,
        jwtAudience,
        jwksUri,
    };
}
//# sourceMappingURL=supabase-auth.config.js.map