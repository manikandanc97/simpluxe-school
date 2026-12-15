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
import { Body, Controller, Get, Headers, HttpCode, HttpStatus, Post, UseGuards, } from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { CurrentTenant } from '../tenant/current-tenant.decorator.js';
import { TenantGuard } from '../tenant/tenant.guard.js';
import { AuthGuard } from './auth.guard.js';
import { AuthService } from './auth.service.js';
import { CurrentUser } from './current-user.decorator.js';
import { LoginDto, OAuthCallbackDto, OAuthStartDto, RefreshDto, SetupPasswordDto, } from './dto/auth.dto.js';
let AuthController = class AuthController {
    authService;
    constructor(authService) {
        this.authService = authService;
    }
    async login(dto) {
        return this.authService.login(dto);
    }
    async refresh(dto) {
        return this.authService.refresh(dto);
    }
    async setupPassword(dto) {
        return this.authService.setupPassword(dto);
    }
    async startGoogleOAuth(dto) {
        return this.authService.startGoogleOAuth(dto);
    }
    async completeGoogleOAuth(dto) {
        return this.authService.completeGoogleOAuth(dto);
    }
    async logout(authorization) {
        const token = typeof authorization === 'string' &&
            authorization.toLowerCase().startsWith('bearer ')
            ? authorization.slice(7).trim()
            : undefined;
        return this.authService.logout(token);
    }
    getSession(user, tenant) {
        return {
            user: {
                userId: user.userId,
                email: user.email,
                role: user.role,
                aal: user.aal,
            },
            tenant,
        };
    }
};
__decorate([
    Post('login'),
    HttpCode(HttpStatus.OK),
    UseGuards(ThrottlerGuard),
    Throttle({ auth: { limit: 10, ttl: 60_000 } }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LoginDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    Post('refresh'),
    HttpCode(HttpStatus.OK),
    UseGuards(ThrottlerGuard),
    Throttle({ auth: { limit: 20, ttl: 60_000 } }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [RefreshDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    Post('setup-password'),
    HttpCode(HttpStatus.OK),
    UseGuards(ThrottlerGuard),
    Throttle({ auth: { limit: 5, ttl: 60_000 } }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SetupPasswordDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "setupPassword", null);
__decorate([
    Post('oauth/google/start'),
    HttpCode(HttpStatus.OK),
    UseGuards(ThrottlerGuard),
    Throttle({ auth: { limit: 20, ttl: 60_000 } }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [OAuthStartDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "startGoogleOAuth", null);
__decorate([
    Post('oauth/google/callback'),
    HttpCode(HttpStatus.OK),
    UseGuards(ThrottlerGuard),
    Throttle({ auth: { limit: 20, ttl: 60_000 } }),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [OAuthCallbackDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "completeGoogleOAuth", null);
__decorate([
    Post('logout'),
    HttpCode(HttpStatus.OK),
    __param(0, Headers('authorization')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    Get('session'),
    UseGuards(AuthGuard, TenantGuard),
    __param(0, CurrentUser()),
    __param(1, CurrentTenant()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "getSession", null);
AuthController = __decorate([
    Controller('auth'),
    __metadata("design:paramtypes", [AuthService])
], AuthController);
export { AuthController };
//# sourceMappingURL=auth.controller.js.map