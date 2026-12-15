import { Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { MembershipStatus } from '../../../generated/prisma/enums.js';

export enum TeacherStatusFilter {
  ALL = 'ALL',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
  INVITED = 'INVITED',
}

function trimString(value: unknown): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

function trimNullableString(value: unknown): unknown {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export class ListTeachersQueryDto {
  @IsOptional()
  @IsUUID()
  academicYearId?: string;

  @IsOptional()
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MaxLength(120)
  search?: string;

  @IsOptional()
  @IsEnum(TeacherStatusFilter)
  status?: TeacherStatusFilter;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  pageSize?: number;
}

export class CreateTeacherDto {
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  fullName!: string;

  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(1)
  @MaxLength(64)
  employeeId!: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @IsOptional()
  @Transform(({ value }) => trimNullableString(value))
  @IsString()
  @MaxLength(32)
  phone?: string | null;
}

export class UpdateTeacherDto {
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  fullName!: string;

  @IsOptional()
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(1)
  @MaxLength(64)
  employeeId?: string;

  @IsOptional()
  @Transform(({ value }) => trimNullableString(value))
  @IsString()
  @MaxLength(32)
  phone?: string | null;
}

export class UpdateTeacherStatusDto {
  @IsEnum(MembershipStatus)
  status!: MembershipStatus;
}

export class CreateTeacherAssignmentDto {
  @IsUUID()
  sectionId!: string;

  @IsOptional()
  @Transform(({ value }) => trimNullableString(value))
  @IsString()
  @MaxLength(80)
  subjectName?: string | null;

  @IsOptional()
  @IsBoolean()
  isClassTeacher?: boolean;
}

export class UpdateTeacherAssignmentDto {
  @IsOptional()
  @Transform(({ value }) => trimNullableString(value))
  @IsString()
  @MaxLength(80)
  subjectName?: string | null;

  @IsOptional()
  @IsBoolean()
  isClassTeacher?: boolean;
}
