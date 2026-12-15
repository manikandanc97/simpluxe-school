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
import { Inject, Injectable } from '@nestjs/common';
import { createClient, } from '@supabase/supabase-js';
import { SUPABASE_AUTH_CONFIG, } from './supabase-auth.config.js';
const SERVER_ONLY_AUTH_OPTIONS = {
    auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
    },
};
let SupabaseClientsService = class SupabaseClientsService {
    url;
    publishableKey;
    publicClient;
    adminClient;
    constructor(config) {
        this.url = config.url;
        this.publishableKey = config.publishableKey;
        this.publicClient = createClient(config.url, config.publishableKey, SERVER_ONLY_AUTH_OPTIONS);
        this.adminClient = createClient(config.url, config.serviceRoleKey, SERVER_ONLY_AUTH_OPTIONS);
    }
    createIsolatedAuthClient() {
        return createClient(this.url, this.publishableKey, SERVER_ONLY_AUTH_OPTIONS);
    }
    createIsolatedPkceClient(storage) {
        return createClient(this.url, this.publishableKey, {
            auth: {
                ...SERVER_ONLY_AUTH_OPTIONS.auth,
                persistSession: true,
                flowType: 'pkce',
                storage,
            },
        });
    }
    getPublicClient() {
        return this.publicClient;
    }
    getAdminClient() {
        return this.adminClient;
    }
};
SupabaseClientsService = __decorate([
    Injectable(),
    __param(0, Inject(SUPABASE_AUTH_CONFIG)),
    __metadata("design:paramtypes", [Object])
], SupabaseClientsService);
export { SupabaseClientsService };
//# sourceMappingURL=supabase-clients.service.js.map