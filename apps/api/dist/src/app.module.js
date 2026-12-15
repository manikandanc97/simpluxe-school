var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { validateSupabaseEnv } from './auth/supabase-auth.config.js';
import { validateCryptoEnv } from './crypto/crypto.config.js';
import { CryptoModule } from './crypto/crypto.module.js';
import { validateDatabaseEnv } from './database/database.config.js';
import { DatabaseModule } from './database/database.module.js';
import { ParentModule } from './parent/parent.module.js';
import { SuperAdminModule } from './super-admin/super-admin.module.js';
import { SchoolAdminModule } from './school-admin/school-admin.module.js';
import { TeacherModule } from './teacher/teacher.module.js';
import { TenantModule } from './tenant/tenant.module.js';
function validateEnv(env) {
    validateDatabaseEnv(env);
    validateSupabaseEnv(env);
    validateCryptoEnv(env);
    return env;
}
let AppModule = class AppModule {
};
AppModule = __decorate([
    Module({
        imports: [
            ConfigModule.forRoot({
                isGlobal: true,
                validate: validateEnv,
            }),
            ThrottlerModule.forRoot([
                {
                    name: 'auth',
                    ttl: 60_000,
                    limit: 10,
                },
            ]),
            DatabaseModule,
            CryptoModule,
            AuthModule,
            TenantModule,
            SuperAdminModule,
            SchoolAdminModule,
            TeacherModule,
            ParentModule,
        ],
        controllers: [AppController],
        providers: [AppService],
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map