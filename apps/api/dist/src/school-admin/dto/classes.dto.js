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
import { IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Max, MaxLength, Min, } from 'class-validator';
function trimString({ value }) {
    return typeof value === 'string' ? value.trim() : value;
}
function normalizeOptionalCapacity({ value }) {
    if (value === '' || value === undefined || value === null) {
        return null;
    }
    return value;
}
export class ListClassesQueryDto {
    academicYearId;
}
__decorate([
    IsOptional(),
    IsUUID('4', { message: 'Academic year ID must be a valid UUID.' }),
    __metadata("design:type", String)
], ListClassesQueryDto.prototype, "academicYearId", void 0);
export class CreateClassDto {
    name;
    displayOrder;
}
__decorate([
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'Class name is required.' }),
    MaxLength(60, {
        message: 'Class name must be 60 characters or fewer.',
    }),
    __metadata("design:type", String)
], CreateClassDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt({ message: 'Display order must be a whole number.' }),
    Min(0, { message: 'Display order must be 0 or greater.' }),
    Max(9999, { message: 'Display order must be 9999 or less.' }),
    __metadata("design:type", Number)
], CreateClassDto.prototype, "displayOrder", void 0);
export class UpdateClassDto {
    name;
    displayOrder;
}
__decorate([
    IsOptional(),
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'Class name is required.' }),
    MaxLength(60, {
        message: 'Class name must be 60 characters or fewer.',
    }),
    __metadata("design:type", String)
], UpdateClassDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt({ message: 'Display order must be a whole number.' }),
    Min(0, { message: 'Display order must be 0 or greater.' }),
    Max(9999, { message: 'Display order must be 9999 or less.' }),
    __metadata("design:type", Number)
], UpdateClassDto.prototype, "displayOrder", void 0);
export class CreateSectionDto {
    academicYearId;
    name;
    capacity;
}
__decorate([
    IsUUID('4', { message: 'Academic year ID must be a valid UUID.' }),
    __metadata("design:type", String)
], CreateSectionDto.prototype, "academicYearId", void 0);
__decorate([
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'Section name is required.' }),
    MaxLength(40, {
        message: 'Section name must be 40 characters or fewer.',
    }),
    __metadata("design:type", String)
], CreateSectionDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    Transform(normalizeOptionalCapacity),
    Type(() => Number),
    IsInt({ message: 'Capacity must be a whole number.' }),
    Min(1, { message: 'Capacity must be at least 1.' }),
    Max(500, { message: 'Capacity must be 500 or less.' }),
    __metadata("design:type", Object)
], CreateSectionDto.prototype, "capacity", void 0);
export class UpdateSectionDto {
    name;
    capacity;
}
__decorate([
    IsOptional(),
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'Section name is required.' }),
    MaxLength(40, {
        message: 'Section name must be 40 characters or fewer.',
    }),
    __metadata("design:type", String)
], UpdateSectionDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    Transform(normalizeOptionalCapacity),
    Type(() => Number),
    IsInt({ message: 'Capacity must be a whole number.' }),
    Min(1, { message: 'Capacity must be at least 1.' }),
    Max(500, { message: 'Capacity must be 500 or less.' }),
    __metadata("design:type", Object)
], UpdateSectionDto.prototype, "capacity", void 0);
//# sourceMappingURL=classes.dto.js.map