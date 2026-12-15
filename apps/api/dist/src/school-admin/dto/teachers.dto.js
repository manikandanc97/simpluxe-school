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
import { MembershipStatus } from '../../../generated/prisma/enums.js';
export var TeacherStatusFilter;
(function (TeacherStatusFilter) {
    TeacherStatusFilter["ALL"] = "ALL";
    TeacherStatusFilter["ACTIVE"] = "ACTIVE";
    TeacherStatusFilter["SUSPENDED"] = "SUSPENDED";
    TeacherStatusFilter["INVITED"] = "INVITED";
})(TeacherStatusFilter || (TeacherStatusFilter = {}));
function trimString(value) {
    return typeof value === 'string' ? value.trim() : value;
}
function trimNullableString(value) {
    if (typeof value !== 'string')
        return value;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
}
export class ListTeachersQueryDto {
    academicYearId;
    search;
    status;
    page;
    pageSize;
}
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], ListTeachersQueryDto.prototype, "academicYearId", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimString(value)),
    IsString(),
    MaxLength(120),
    __metadata("design:type", String)
], ListTeachersQueryDto.prototype, "search", void 0);
__decorate([
    IsOptional(),
    IsEnum(TeacherStatusFilter),
    __metadata("design:type", String)
], ListTeachersQueryDto.prototype, "status", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], ListTeachersQueryDto.prototype, "page", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(100),
    __metadata("design:type", Number)
], ListTeachersQueryDto.prototype, "pageSize", void 0);
export class CreateTeacherDto {
    fullName;
    employeeId;
    email;
    phone;
}
__decorate([
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(2),
    MaxLength(120),
    __metadata("design:type", String)
], CreateTeacherDto.prototype, "fullName", void 0);
__decorate([
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(1),
    MaxLength(64),
    __metadata("design:type", String)
], CreateTeacherDto.prototype, "employeeId", void 0);
__decorate([
    Transform(({ value }) => typeof value === 'string' ? value.trim().toLowerCase() : value),
    IsEmail(),
    MaxLength(254),
    __metadata("design:type", String)
], CreateTeacherDto.prototype, "email", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimNullableString(value)),
    IsString(),
    MaxLength(32),
    __metadata("design:type", Object)
], CreateTeacherDto.prototype, "phone", void 0);
export class UpdateTeacherDto {
    fullName;
    employeeId;
    phone;
}
__decorate([
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(2),
    MaxLength(120),
    __metadata("design:type", String)
], UpdateTeacherDto.prototype, "fullName", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(1),
    MaxLength(64),
    __metadata("design:type", String)
], UpdateTeacherDto.prototype, "employeeId", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimNullableString(value)),
    IsString(),
    MaxLength(32),
    __metadata("design:type", Object)
], UpdateTeacherDto.prototype, "phone", void 0);
export class UpdateTeacherStatusDto {
    status;
}
__decorate([
    IsEnum(MembershipStatus),
    __metadata("design:type", String)
], UpdateTeacherStatusDto.prototype, "status", void 0);
export class CreateTeacherAssignmentDto {
    sectionId;
    subjectName;
    isClassTeacher;
}
__decorate([
    IsUUID(),
    __metadata("design:type", String)
], CreateTeacherAssignmentDto.prototype, "sectionId", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimNullableString(value)),
    IsString(),
    MaxLength(80),
    __metadata("design:type", Object)
], CreateTeacherAssignmentDto.prototype, "subjectName", void 0);
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateTeacherAssignmentDto.prototype, "isClassTeacher", void 0);
export class UpdateTeacherAssignmentDto {
    subjectName;
    isClassTeacher;
}
__decorate([
    IsOptional(),
    Transform(({ value }) => trimNullableString(value)),
    IsString(),
    MaxLength(80),
    __metadata("design:type", Object)
], UpdateTeacherAssignmentDto.prototype, "subjectName", void 0);
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateTeacherAssignmentDto.prototype, "isClassTeacher", void 0);
//# sourceMappingURL=teachers.dto.js.map