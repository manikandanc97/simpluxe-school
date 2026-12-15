import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

function trimString({ value }: { value: unknown }): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

export class CreateAcademicYearDto {
  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'Academic year name is required.' })
  @MaxLength(60, {
    message: 'Academic year name must be 60 characters or fewer.',
  })
  name!: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Start date must use YYYY-MM-DD format.',
  })
  startDate!: string;

  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'End date must use YYYY-MM-DD format.',
  })
  endDate!: string;

  @IsOptional()
  @IsBoolean()
  isCurrent?: boolean;
}

export class UpdateAcademicYearDto {
  @IsOptional()
  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: 'Academic year name is required.' })
  @MaxLength(60, {
    message: 'Academic year name must be 60 characters or fewer.',
  })
  name?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Start date must use YYYY-MM-DD format.',
  })
  startDate?: string;

  @IsOptional()
  @IsString()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'End date must use YYYY-MM-DD format.',
  })
  endDate?: string;
}
