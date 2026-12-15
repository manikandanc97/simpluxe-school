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
import { IsEnum, IsInt, IsOptional, IsString, IsUUID, Matches, Max, MaxLength, Min, MinLength, } from 'class-validator';
import { StudentStatus } from '../../../generated/prisma/enums.js';
export var StudentStatusFilter;
(function (StudentStatusFilter) {
    StudentStatusFilter["ALL"] = "ALL";
    StudentStatusFilter["ACTIVE"] = "ACTIVE";
    StudentStatusFilter["INACTIVE"] = "INACTIVE";
    StudentStatusFilter["ALUMNI"] = "ALUMNI";
    StudentStatusFilter["TRANSFERRED"] = "TRANSFERRED";
})(StudentStatusFilter || (StudentStatusFilter = {}));
function trimString(value) {
    return typeof value === 'string' ? value.trim() : value;
}
function trimNullableString(value) {
    if (typeof value !== 'string')
        return value;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
}
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
export class ListStudentsQueryDto {
    academicYearId;
    classId;
    sectionId;
    status;
    search;
    page;
    pageSize;
}
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], ListStudentsQueryDto.prototype, "academicYearId", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], ListStudentsQueryDto.prototype, "classId", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], ListStudentsQueryDto.prototype, "sectionId", void 0);
__decorate([
    IsOptional(),
    IsEnum(StudentStatusFilter),
    __metadata("design:type", String)
], ListStudentsQueryDto.prototype, "status", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimString(value)),
    IsString(),
    MaxLength(120),
    __metadata("design:type", String)
], ListStudentsQueryDto.prototype, "search", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], ListStudentsQueryDto.prototype, "page", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(100),
    __metadata("design:type", Number)
], ListStudentsQueryDto.prototype, "pageSize", void 0);
export class CreateStudentDto {
    admissionNo;
    firstName;
    lastName;
    academicYearId;
    classId;
    sectionId;
    rollNumber;
    dateOfBirth;
    status;
}
__decorate([
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(1),
    MaxLength(64),
    __metadata("design:type", String)
], CreateStudentDto.prototype, "admissionNo", void 0);
__decorate([
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(1),
    MaxLength(80),
    __metadata("design:type", String)
], CreateStudentDto.prototype, "firstName", void 0);
__decorate([
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(1),
    MaxLength(80),
    __metadata("design:type", String)
], CreateStudentDto.prototype, "lastName", void 0);
__decorate([
    IsUUID(),
    __metadata("design:type", String)
], CreateStudentDto.prototype, "academicYearId", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], CreateStudentDto.prototype, "classId", void 0);
__decorate([
    IsUUID(),
    __metadata("design:type", String)
], CreateStudentDto.prototype, "sectionId", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimNullableString(value)),
    IsString(),
    MaxLength(32),
    __metadata("design:type", Object)
], CreateStudentDto.prototype, "rollNumber", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimNullableString(value)),
    IsString(),
    Matches(ISO_DATE_REGEX, {
        message: 'dateOfBirth must be in YYYY-MM-DD format',
    }),
    __metadata("design:type", Object)
], CreateStudentDto.prototype, "dateOfBirth", void 0);
__decorate([
    IsOptional(),
    IsEnum(StudentStatus),
    __metadata("design:type", String)
], CreateStudentDto.prototype, "status", void 0);
export class UpdateStudentDto {
    admissionNo;
    firstName;
    lastName;
    academicYearId;
    classId;
    sectionId;
    rollNumber;
    dateOfBirth;
    status;
}
__decorate([
    IsOptional(),
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(1),
    MaxLength(64),
    __metadata("design:type", String)
], UpdateStudentDto.prototype, "admissionNo", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(1),
    MaxLength(80),
    __metadata("design:type", String)
], UpdateStudentDto.prototype, "firstName", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimString(value)),
    IsString(),
    MinLength(1),
    MaxLength(80),
    __metadata("design:type", String)
], UpdateStudentDto.prototype, "lastName", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], UpdateStudentDto.prototype, "academicYearId", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], UpdateStudentDto.prototype, "classId", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], UpdateStudentDto.prototype, "sectionId", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimNullableString(value)),
    IsString(),
    MaxLength(32),
    __metadata("design:type", Object)
], UpdateStudentDto.prototype, "rollNumber", void 0);
__decorate([
    IsOptional(),
    Transform(({ value }) => trimNullableString(value)),
    IsString(),
    Matches(ISO_DATE_REGEX, {
        message: 'dateOfBirth must be in YYYY-MM-DD format',
    }),
    __metadata("design:type", Object)
], UpdateStudentDto.prototype, "dateOfBirth", void 0);
__decorate([
    IsOptional(),
    IsEnum(StudentStatus),
    __metadata("design:type", String)
], UpdateStudentDto.prototype, "status", void 0);
export class UpdateStudentStatusDto {
    status;
}
__decorate([
    IsEnum(StudentStatus),
    __metadata("design:type", String)
], UpdateStudentStatusDto.prototype, "status", void 0);
//# sourceMappingURL=students.dto.js.map