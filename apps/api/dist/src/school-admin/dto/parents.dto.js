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
import { IsBoolean, IsEmail, IsEnum, IsInt, IsOptional, IsString, IsUUID, Max, MaxLength, Min, MinLength, } from 'class-validator';
import { MembershipStatus, ParentRelationship, } from '../../../generated/prisma/enums.js';
export var ParentStatusFilter;
(function (ParentStatusFilter) {
    ParentStatusFilter["ALL"] = "ALL";
    ParentStatusFilter["ACTIVE"] = "ACTIVE";
    ParentStatusFilter["SUSPENDED"] = "SUSPENDED";
    ParentStatusFilter["INVITED"] = "INVITED";
})(ParentStatusFilter || (ParentStatusFilter = {}));
function trimString(value) {
    return typeof value === 'string' ? value.trim() : value;
}
function trimNullableString(value) {
    if (typeof value !== 'string')
        return value;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
}
export class ListParentsQueryDto {
    search;
    status;
    page;
    pageSize;
}
__decorate([
    IsOptional(),
    Transform(({ value }) => trimString(value)),
    IsString(),
    MaxLength(120),
    __metadata("design:type", String)
], ListParentsQueryDto.prototype, "search", void 0);
__decorate([
    IsOptional(),
    IsEnum(ParentStatusFilter),
    __metadata("design:type", String)
], ListParentsQueryDto.prototype, "status", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], ListParentsQueryDto.prototype, "page", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(100),
    __metadata("design:type", Number)
], ListParentsQueryDto.prototype, "pageSize", void 0);
export class CreateParentDto {
    fullName;
    email;
    phone;
    studentId;
    relationship;
    isPrimary;
}
__decorate([
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(2),
    MaxLength(120),
    __metadata("design:type", String)
], CreateParentDto.prototype, "fullName", void 0);
__decorate([
    Transform(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() : value),
    IsEmail(),
    MaxLength(254),
    __metadata("design:type", String)
], CreateParentDto.prototype, "email", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimNullableString(value)),
    IsString(),
    MaxLength(32),
    __metadata("design:type", Object)
], CreateParentDto.prototype, "phone", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], CreateParentDto.prototype, "studentId", void 0);
__decorate([
    IsOptional(),
    IsEnum(ParentRelationship),
    __metadata("design:type", String)
], CreateParentDto.prototype, "relationship", void 0);
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateParentDto.prototype, "isPrimary", void 0);
export class UpdateParentDto {
    fullName;
    phone;
}
__decorate([
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(2),
    MaxLength(120),
    __metadata("design:type", String)
], UpdateParentDto.prototype, "fullName", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimNullableString(value)),
    IsString(),
    MaxLength(32),
    __metadata("design:type", Object)
], UpdateParentDto.prototype, "phone", void 0);
export class UpdateParentStatusDto {
    status;
}
__decorate([
    IsEnum(MembershipStatus),
    __metadata("design:type", String)
], UpdateParentStatusDto.prototype, "status", void 0);
export class LinkParentStudentDto {
    studentId;
    relationship;
    isPrimary;
}
__decorate([
    IsUUID(),
    __metadata("design:type", String)
], LinkParentStudentDto.prototype, "studentId", void 0);
__decorate([
    IsEnum(ParentRelationship),
    __metadata("design:type", String)
], LinkParentStudentDto.prototype, "relationship", void 0);
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], LinkParentStudentDto.prototype, "isPrimary", void 0);
//# sourceMappingURL=parents.dto.js.map