import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TenantModule } from '../tenant/tenant.module.js';
import { AuthController } from './auth.controller.js';
import { AuthGuard } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { JwtVerifierService } from './jwt-verifier.service.js';
import {
  SUPABASE_AUTH_CONFIG,
  loadSupabaseAuthConfig,
} from './supabase-auth.config.js';
import { SupabaseClientsService } from './supabase-clients.service.js';

@Module({
  imports: [TenantModule],
  controllers: [AuthController],
  providers: [
    {
      provide: SUPABASE_AUTH_CONFIG,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        loadSupabaseAuthConfig(configService),
    },
    SupabaseClientsService,
    JwtVerifierService,
    AuthGuard,
    AuthService,
  ],
  exports: [
    SUPABASE_AUTH_CONFIG,
    SupabaseClientsService,
    JwtVerifierService,
    AuthGuard,
    AuthService,
  ],
})
export class AuthModule {}
