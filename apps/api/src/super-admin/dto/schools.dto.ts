import { Transform, Type } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateIf,
} from 'class-validator';
import { SchoolStatus } from '../../../generated/prisma/enums.js';

function trimString({ value }: { value: unknown }): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

function trimToNull({ value }: { value: unknown }): unknown {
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
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @MaxLength(120)
  search?: string;

  @IsOptional()
  @IsEnum(SchoolStatus)
  status?: SchoolStatus;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  pageSize: number = 5;
}

export class CreateSchoolDto {
  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'School name is required.' })
  @MinLength(2, { message: 'School name must be at least 2 characters.' })
  @MaxLength(120, { message: 'School name must be 120 characters or fewer.' })
  name!: string;

  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'School code is required.' })
  @Matches(/^[A-Za-z0-9_-]{2,20}$/, {
    message:
      'School code must be 2-20 characters using letters, numbers, hyphens, or underscores.',
  })
  code!: string;

  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'City / Town is required.' })
  @MaxLength(80, { message: 'City / Town must be 80 characters or fewer.' })
  city!: string;

  @IsOptional()
  @Transform(trimToNull)
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @IsEmail({}, { message: 'Enter a valid email address.' })
  @MaxLength(254, { message: 'Email address must be 254 characters or fewer.' })
  email?: string | null;

  @IsOptional()
  @Transform(trimToNull)
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @Matches(/^[+\d\s()-]{7,20}$/, {
    message: 'Enter a valid contact number.',
  })
  phone?: string | null;

  @IsOptional()
  @Transform(trimToNull)
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @IsString()
  @MaxLength(300, { message: 'Address must be 300 characters or fewer.' })
  address?: string | null;
}

export class UpdateSchoolDto {
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'School name is required.' })
  @MinLength(2, { message: 'School name must be at least 2 characters.' })
  @MaxLength(120, { message: 'School name must be 120 characters or fewer.' })
  name?: string;

  @IsOptional()
  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'School code is required.' })
  @Matches(/^[A-Za-z0-9_-]{2,20}$/, {
    message:
      'School code must be 2-20 characters using letters, numbers, hyphens, or underscores.',
  })
  code?: string;

  @IsOptional()
  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'City / Town is required.' })
  @MaxLength(80, { message: 'City / Town must be 80 characters or fewer.' })
  city?: string;

  @IsOptional()
  @Transform(trimToNull)
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @IsEmail({}, { message: 'Enter a valid email address.' })
  @MaxLength(254, { message: 'Email address must be 254 characters or fewer.' })
  email?: string | null;

  @IsOptional()
  @Transform(trimToNull)
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @Matches(/^[+\d\s()-]{7,20}$/, {
    message: 'Enter a valid contact number.',
  })
  phone?: string | null;

  @IsOptional()
  @Transform(trimToNull)
  @ValidateIf((_obj, value) => value !== null && value !== undefined)
  @IsString()
  @MaxLength(300, { message: 'Address must be 300 characters or fewer.' })
  address?: string | null;
}

export class UpdateSchoolStatusDto {
  @IsEnum(SchoolStatus, {
    message: 'Status must be ACTIVE, SUSPENDED, or ARCHIVED.',
  })
  status!: SchoolStatus;
}
