import { ConfigService } from '@nestjs/config';
export declare const DATABASE_CONFIG: unique symbol;
export interface DatabaseConfig {
    url: string;
}
export declare function validateDatabaseEnv(env: Record<string, unknown>): Record<string, unknown>;
export declare function loadDatabaseConfig(configService: ConfigService): DatabaseConfig;
