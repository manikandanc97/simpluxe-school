import { ConfigService } from '@nestjs/config';

export const DATABASE_CONFIG = Symbol('DATABASE_CONFIG');

export interface DatabaseConfig {
  url: string;
}

export function validateDatabaseEnv(
  env: Record<string, unknown>,
): Record<string, unknown> {
  const raw = env.DATABASE_URL;
  if (typeof raw !== 'string' || raw.trim().length === 0) {
    throw new Error('Missing required environment variable: DATABASE_URL');
  }

  const value = raw.trim();
  if (value.includes('<') && value.includes('>')) {
    throw new Error(
      'Environment variable DATABASE_URL contains an unreplaced placeholder',
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error('Environment variable DATABASE_URL must be a valid URL');
  }

  if (parsed.protocol !== 'postgresql:' && parsed.protocol !== 'postgres:') {
    throw new Error(
      'Environment variable DATABASE_URL must use postgresql or postgres protocol',
    );
  }

  return env;
}

export function loadDatabaseConfig(
  configService: ConfigService,
): DatabaseConfig {
  const url = configService.get<string>('DATABASE_URL');
  validateDatabaseEnv({ DATABASE_URL: url });
  return { url: url!.trim() };
}
