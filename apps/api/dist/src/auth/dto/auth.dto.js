var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsEmail, IsIn, IsNotEmpty, IsOptional, IsString, IsUrl, IsUUID, MinLength, } from 'class-validator';
export const OAUTH_PORTALS = [
    'common',
    'super-admin',
    'school-admin',
    'teacher',
    'parent',
];
export class LoginDto {
    email;
    password;
    schoolId;
}
__decorate([
    IsEmail(),
    __metadata("design:type", String)
], LoginDto.prototype, "email", void 0);
__decorate([
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], LoginDto.prototype, "schoolId", void 0);
export class RefreshDto {
    refreshToken;
    schoolId;
}
__decorate([
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], RefreshDto.prototype, "refreshToken", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], RefreshDto.prototype, "schoolId", void 0);
export class SetupPasswordDto {
    accessToken;
    password;
}
__decorate([
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], SetupPasswordDto.prototype, "accessToken", void 0);
__decorate([
    IsString(),
    MinLength(12),
    __metadata("design:type", String)
], SetupPasswordDto.prototype, "password", void 0);
export class OAuthStartDto {
    redirectTo;
    portal;
    schoolId;
}
__decorate([
    IsUrl({ require_tld: false, protocols: ['http', 'https'] }),
    __metadata("design:type", String)
], OAuthStartDto.prototype, "redirectTo", void 0);
__decorate([
    IsIn(OAUTH_PORTALS),
    __metadata("design:type", String)
], OAuthStartDto.prototype, "portal", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], OAuthStartDto.prototype, "schoolId", void 0);
export class OAuthCallbackDto {
    code;
    flowId;
    state;
    schoolId;
}
__decorate([
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], OAuthCallbackDto.prototype, "code", void 0);
__decorate([
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], OAuthCallbackDto.prototype, "flowId", void 0);
__decorate([
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], OAuthCallbackDto.prototype, "state", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], OAuthCallbackDto.prototype, "schoolId", void 0);
//# sourceMappingURL=auth.dto.js.map