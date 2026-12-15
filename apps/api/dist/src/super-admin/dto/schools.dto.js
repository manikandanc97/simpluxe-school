var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Transform, Type } from 'class-transformer';
import { IsEmail, IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength, ValidateIf, } from 'class-validator';
import { SchoolStatus } from '../../../generated/prisma/enums.js';
function trimString({ value }) {
    return typeof value === 'string' ? value.trim() : value;
}
function trimToNull({ value }) {
    if (value === null || value === undefined) {
        return null;
    }
    if (typeof value === 'string') {
        const trimmed = value.trim();
        return trimmed.length === 0 ? null : trimmed;
    }
    return value;
}
export class ListSchoolsQueryDto {
    search;
    status;
    page = 1;
    pageSize = 5;
}
__decorate([
    IsOptional(),
    Transform(trimString),
    IsString(),
    MaxLength(120),
    __metadata("design:type", String)
], ListSchoolsQueryDto.prototype, "search", void 0);
__decorate([
    IsOptional(),
    IsEnum(SchoolStatus),
    __metadata("design:type", String)
], ListSchoolsQueryDto.prototype, "status", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], ListSchoolsQueryDto.prototype, "page", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(50),
    __metadata("design:type", Number)
], ListSchoolsQueryDto.prototype, "pageSize", void 0);
export class CreateSchoolDto {
    name;
    code;
    city;
    email;
    phone;
    address;
}
__decorate([
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'School name is required.' }),
    MinLength(2, { message: 'School name must be at least 2 characters.' }),
    MaxLength(120, { message: 'School name must be 120 characters or fewer.' }),
    __metadata("design:type", String)
], CreateSchoolDto.prototype, "name", void 0);
__decorate([
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'School code is required.' }),
    Matches(/^[A-Za-z0-9_-]{2,20}$/, {
        message: 'School code must be 2-20 characters using letters, numbers, hyphens, or underscores.',
    }),
    __metadata("design:type", String)
], CreateSchoolDto.prototype, "code", void 0);
__decorate([
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'City / Town is required.' }),
    MaxLength(80, { message: 'City / Town must be 80 characters or fewer.' }),
    __metadata("design:type", String)
], CreateSchoolDto.prototype, "city", void 0);
__decorate([
    IsOptional(),
    Transform(trimToNull),
    ValidateIf((_obj, value) => value !== null && value !== undefined),
    IsEmail({}, { message: 'Enter a valid email address.' }),
    MaxLength(254, { message: 'Email address must be 254 characters or fewer.' }),
    __metadata("design:type", Object)
], CreateSchoolDto.prototype, "email", void 0);
__decorate([
    IsOptional(),
    Transform(trimToNull),
    ValidateIf((_obj, value) => value !== null && value !== undefined),
    Matches(/^[+\d\s()-]{7,20}$/, {
        message: 'Enter a valid contact number.',
    }),
    __metadata("design:type", Object)
], CreateSchoolDto.prototype, "phone", void 0);
__decorate([
    IsOptional(),
    Transform(trimToNull),
    ValidateIf((_obj, value) => value !== null && value !== undefined),
    IsString(),
    MaxLength(300, { message: 'Address must be 300 characters or fewer.' }),
    __metadata("design:type", Object)
], CreateSchoolDto.prototype, "address", void 0);
export class UpdateSchoolDto {
    name;
    code;
    city;
    email;
    phone;
    address;
}
__decorate([
    IsOptional(),
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'School name is required.' }),
    MinLength(2, { message: 'School name must be at least 2 characters.' }),
    MaxLength(120, { message: 'School name must be 120 characters or fewer.' }),
    __metadata("design:type", String)
], UpdateSchoolDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'School code is required.' }),
    Matches(/^[A-Za-z0-9_-]{2,20}$/, {
        message: 'School code must be 2-20 characters using letters, numbers, hyphens, or underscores.',
    }),
    __metadata("design:type", String)
], UpdateSchoolDto.prototype, "code", void 0);
__decorate([
    IsOptional(),
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'City / Town is required.' }),
    MaxLength(80, { message: 'City / Town must be 80 characters or fewer.' }),
    __metadata("design:type", String)
], UpdateSchoolDto.prototype, "city", void 0);
__decorate([
    IsOptional(),
    Transform(trimToNull),
    ValidateIf((_obj, value) => value !== null && value !== undefined),
    IsEmail({}, { message: 'Enter a valid email address.' }),
    MaxLength(254, { message: 'Email address must be 254 characters or fewer.' }),
    __metadata("design:type", Object)
], UpdateSchoolDto.prototype, "email", void 0);
__decorate([
    IsOptional(),
    Transform(trimToNull),
    ValidateIf((_obj, value) => value !== null && value !== undefined),
    Matches(/^[+\d\s()-]{7,20}$/, {
        message: 'Enter a valid contact number.',
    }),
    __metadata("design:type", Object)
], UpdateSchoolDto.prototype, "phone", void 0);
__decorate([
    IsOptional(),
    Transform(trimToNull),
    ValidateIf((_obj, value) => value !== null && value !== undefined),
    IsString(),
    MaxLength(300, { message: 'Address must be 300 characters or fewer.' }),
    __metadata("design:type", Object)
], UpdateSchoolDto.prototype, "address", void 0);
export class UpdateSchoolStatusDto {
    status;
}
__decorate([
    IsEnum(SchoolStatus, {
        message: 'Status must be ACTIVE, SUSPENDED, or ARCHIVED.',
    }),
    __metadata("design:type", String)
], UpdateSchoolStatusDto.prototype, "status", void 0);
//# sourceMappingURL=schools.dto.js.map