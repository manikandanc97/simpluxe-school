var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TenantModule } from '../tenant/tenant.module.js';
import { AuthController } from './auth.controller.js';
import { AuthGuard } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { JwtVerifierService } from './jwt-verifier.service.js';
import { SUPABASE_AUTH_CONFIG, loadSupabaseAuthConfig, } from './supabase-auth.config.js';
import { SupabaseClientsService } from './supabase-clients.service.js';
let AuthModule = class AuthModule {
};
AuthModule = __decorate([
    Module({
        imports: [TenantModule],
        controllers: [AuthController],
        providers: [
            {
                provide: SUPABASE_AUTH_CONFIG,
                inject: [ConfigService],
                useFactory: (configService) => loadSupabaseAuthConfig(configService),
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
], AuthModule);
export { AuthModule };
//# sourceMappingURL=auth.module.js.map