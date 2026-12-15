import { Transform, Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

function trimString({ value }: { value: unknown }): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

function normalizeOptionalCapacity({ value }: { value: unknown }): unknown {
  if (value === '' || value === undefined || value === null) {
    return null;
  }
  return value;
}

export class ListClassesQueryDto {
  @IsOptional()
  @IsUUID('4', { message: 'Academic year ID must be a valid UUID.' })
  academicYearId?: string;
}

export class CreateClassDto {
  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'Class name is required.' })
  @MaxLength(60, {
    message: 'Class name must be 60 characters or fewer.',
  })
  name!: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Display order must be a whole number.' })
  @Min(0, { message: 'Display order must be 0 or greater.' })
  @Max(9999, { message: 'Display order must be 9999 or less.' })
  displayOrder?: number;
}

export class UpdateClassDto {
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'Class name is required.' })
  @MaxLength(60, {
    message: 'Class name must be 60 characters or fewer.',
  })
  name?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Display order must be a whole number.' })
  @Min(0, { message: 'Display order must be 0 or greater.' })
  @Max(9999, { message: 'Display order must be 9999 or less.' })
  displayOrder?: number;
}

export class CreateSectionDto {
  @IsUUID('4', { message: 'Academic year ID must be a valid UUID.' })
  academicYearId!: string;

  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'Section name is required.' })
  @MaxLength(40, {
    message: 'Section name must be 40 characters or fewer.',
  })
  name!: string;

  @IsOptional()
  @Transform(normalizeOptionalCapacity)
  @Type(() => Number)
  @IsInt({ message: 'Capacity must be a whole number.' })
  @Min(1, { message: 'Capacity must be at least 1.' })
  @Max(500, { message: 'Capacity must be 500 or less.' })
  capacity?: number | null;
}

export class UpdateSectionDto {
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'Section name is required.' })
  @MaxLength(40, {
    message: 'Section name must be 40 characters or fewer.',
  })
  name?: string;

  @IsOptional()
  @Transform(normalizeOptionalCapacity)
  @Type(() => Number)
  @IsInt({ message: 'Capacity must be a whole number.' })
  @Min(1, { message: 'Capacity must be at least 1.' })
  @Max(500, { message: 'Capacity must be 500 or less.' })
  capacity?: number | null;
}
