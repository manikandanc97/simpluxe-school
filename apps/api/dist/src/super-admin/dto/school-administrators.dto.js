var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Transform } from 'class-transformer';
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Matches, MaxLength, MinLength, } from 'class-validator';
import { MembershipStatus } from '../../../generated/prisma/enums.js';
function trimString({ value }) {
    return typeof value === 'string' ? value.trim() : value;
}
function trimToNull({ value }) {
    if (value === null || value === undefined)
        return null;
    if (typeof value !== 'string')
        return value;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
}
export class AssignSchoolAdministratorDto {
    fullName;
    email;
    phone;
}
__decorate([
    Transform(trimString),
    IsString(),
    IsNotEmpty(),
    MinLength(2),
    MaxLength(100),
    __metadata("design:type", String)
], AssignSchoolAdministratorDto.prototype, "fullName", void 0);
__decorate([
    Transform(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() : value),
    IsEmail(),
    MaxLength(254),
    __metadata("design:type", String)
], AssignSchoolAdministratorDto.prototype, "email", void 0);
__decorate([
    IsOptional(),
    Transform(trimToNull),
    Matches(/^\+?[0-9][0-9\s()-]{6,19}$/, {
        message: 'Enter a valid phone number.',
    }),
    __metadata("design:type", Object)
], AssignSchoolAdministratorDto.prototype, "phone", void 0);
export class UpdateSchoolAdministratorStatusDto {
    status;
}
__decorate([
    IsEnum(MembershipStatus),
    __metadata("design:type", String)
], UpdateSchoolAdministratorStatusDto.prototype, "status", void 0);
//# sourceMappingURL=school-administrators.dto.js.map