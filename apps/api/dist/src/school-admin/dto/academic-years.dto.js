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
import { IsBoolean, IsNotEmpty, IsOptional, IsString, Matches, MaxLength, } from 'class-validator';
function trimString({ value }) {
    return typeof value === 'string' ? value.trim() : value;
}
export class CreateAcademicYearDto {
    name;
    startDate;
    endDate;
    isCurrent;
}
__decorate([
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'Academic year name is required.' }),
    MaxLength(60, {
        message: 'Academic year name must be 60 characters or fewer.',
    }),
    __metadata("design:type", String)
], CreateAcademicYearDto.prototype, "name", void 0);
__decorate([
    IsString(),
    Matches(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'Start date must use YYYY-MM-DD format.',
    }),
    __metadata("design:type", String)
], CreateAcademicYearDto.prototype, "startDate", void 0);
__decorate([
    IsString(),
    Matches(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'End date must use YYYY-MM-DD format.',
    }),
    __metadata("design:type", String)
], CreateAcademicYearDto.prototype, "endDate", void 0);
__decorate([
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], CreateAcademicYearDto.prototype, "isCurrent", void 0);
export class UpdateAcademicYearDto {
    name;
    startDate;
    endDate;
}
__decorate([
    IsOptional(),
    Transform(trimString),
    IsString(),
    IsNotEmpty({ message: 'Academic year name is required.' }),
    MaxLength(60, {
        message: 'Academic year name must be 60 characters or fewer.',
    }),
    __metadata("design:type", String)
], UpdateAcademicYearDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    IsString(),
    Matches(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'Start date must use YYYY-MM-DD format.',
    }),
    __metadata("design:type", String)
], UpdateAcademicYearDto.prototype, "startDate", void 0);
__decorate([
    IsOptional(),
    IsString(),
    Matches(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'End date must use YYYY-MM-DD format.',
    }),
    __metadata("design:type", String)
], UpdateAcademicYearDto.prototype, "endDate", void 0);
//# sourceMappingURL=academic-years.dto.js.map