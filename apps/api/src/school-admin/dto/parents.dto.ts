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
import {
  MembershipStatus,
  ParentRelationship,
} from '../../../generated/prisma/enums.js';

export enum ParentStatusFilter {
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

export class ListParentsQueryDto {
  @IsOptional()
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MaxLength(120)
  search?: string;

  @IsOptional()
  @IsEnum(ParentStatusFilter)
  status?: ParentStatusFilter;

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

export class CreateParentDto {
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  fullName!: string;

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

  @IsOptional()
  @IsUUID()
  studentId?: string;

  @IsOptional()
  @IsEnum(ParentRelationship)
  relationship?: ParentRelationship;

  @IsOptional()
  @IsBoolean()
  isPrimary?: boolean;
}

export class UpdateParentDto {
  @Transform(({ value }) => trimString(value))
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  fullName!: string;

  @IsOptional()
  @Transform(({ value }) => trimNullableString(value))
  @IsString()
  @MaxLength(32)
  phone?: string | null;
}

export class UpdateParentStatusDto {
  @IsEnum(MembershipStatus)
  status!: MembershipStatus;
}

export class LinkParentStudentDto {
  @IsUUID()
  studentId!: string;

  @IsEnum(ParentRelationship)
  relationship!: ParentRelationship;

  @IsOptional()
  @IsBoolean()
  isPrimary?: boolean;
}
