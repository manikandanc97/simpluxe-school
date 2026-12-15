import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  MinLength,
} from 'class-validator';

export const OAUTH_PORTALS = [
  'common',
  'super-admin',
  'school-admin',
  'teacher',
  'parent',
] as const;

export type OAuthPortal = (typeof OAUTH_PORTALS)[number];

export class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  @IsNotEmpty()
  password!: string;

  @IsOptional()
  @IsUUID()
  schoolId?: string;
}

export class RefreshDto {
  @IsString()
  @IsNotEmpty()
  refreshToken!: string;

  @IsOptional()
  @IsUUID()
  schoolId?: string;
}

export class SetupPasswordDto {
  @IsString()
  @IsNotEmpty()
  accessToken!: string;

  @IsString()
  @MinLength(12)
  password!: string;
}

export class OAuthStartDto {
  @IsUrl({ require_tld: false, protocols: ['http', 'https'] })
  redirectTo!: string;

  @IsIn(OAUTH_PORTALS)
  portal!: OAuthPortal;

  @IsOptional()
  @IsUUID()
  schoolId?: string;
}

export class OAuthCallbackDto {
  @IsString()
  @IsNotEmpty()
  code!: string;

  @IsString()
  @IsNotEmpty()
  flowId!: string;

  @IsString()
  @IsNotEmpty()
  state!: string;

  @IsOptional()
  @IsUUID()
  schoolId?: string;
}
