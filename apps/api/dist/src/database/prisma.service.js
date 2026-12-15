var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { AsyncLocalStorage } from 'node:async_hooks';
import { ForbiddenException, Inject, Injectable, } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client.js';
import { DATABASE_CONFIG } from './database.config.js';
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function isValidUuid(value) {
    return typeof value === 'string' && UUID_REGEX.test(value);
}
let PrismaService = class PrismaService extends PrismaClient {
    transactionStorage = new AsyncLocalStorage();
    constructor(config) {
        const adapter = new PrismaPg({ connectionString: config.url });
        super({ adapter });
    }
    async onModuleInit() {
        await this.$connect();
    }
    async onModuleDestroy() {
        await this.$disconnect();
    }
    async runInTenantTransaction(context, fn) {
        this.assertValidContext(context);
        return this.$transaction(async (tx) => {
            const normalizedSchoolId = context.schoolId ?? '';
            const normalizedSuperAdmin = context.isSuperAdmin ? 'true' : 'false';
            await tx.$executeRaw `
        SELECT
          set_config('app.current_user_id', ${context.userId}, true),
          set_config('app.current_school_id', ${normalizedSchoolId}, true),
          set_config('app.is_super_admin', ${normalizedSuperAdmin}, true)
      `;
            return this.transactionStorage.run({ tx, context }, () => fn(tx));
        });
    }
    requireTransactionClient() {
        const store = this.transactionStorage.getStore();
        if (!store || !isValidUuid(store.context.userId)) {
            throw new ForbiddenException('Protected database query requires an active tenant transaction context');
        }
        if (!store.context.allowPreTenantLookup &&
            !store.context.isSuperAdmin &&
            !isValidUuid(store.context.schoolId)) {
            throw new ForbiddenException('Protected database query requires a valid school or super-admin context');
        }
        return store.tx;
    }
    getCurrentDbContext() {
        const store = this.transactionStorage.getStore();
        if (!store) {
            throw new ForbiddenException('No active database tenant transaction context');
        }
        return store.context;
    }
    assertValidContext(context) {
        if (!isValidUuid(context.userId)) {
            throw new ForbiddenException('Invalid user context for database transaction');
        }
        if (context.schoolId !== undefined &&
            context.schoolId !== null &&
            !isValidUuid(context.schoolId)) {
            throw new ForbiddenException('Invalid school context for database transaction');
        }
        if (!context.allowPreTenantLookup &&
            !context.isSuperAdmin &&
            !isValidUuid(context.schoolId)) {
            throw new ForbiddenException('Database transaction requires a valid school or super-admin context');
        }
    }
};
PrismaService = __decorate([
    Injectable(),
    __param(0, Inject(DATABASE_CONFIG)),
    __metadata("design:paramtypes", [Object])
], PrismaService);
export { PrismaService };
//# sourceMappingURL=prisma.service.js.map