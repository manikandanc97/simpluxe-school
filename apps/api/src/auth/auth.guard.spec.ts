import {
  Controller,
  Get,
  INestApplication,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AuthGuard } from './auth.guard.js';
import type { AuthenticatedUser } from './auth.types.js';
import { CurrentUser } from './current-user.decorator.js';
import { JwtVerifierService } from './jwt-verifier.service.js';

@Controller('test-auth')
class TestAuthController {
  @Get('me')
  @UseGuards(AuthGuard)
  getMe(@CurrentUser() user: AuthenticatedUser) {
    return {
      userId: user.userId,
      email: user.email,
      role: user.role,
    };
  }
}

describe('AuthGuard', () => {
  let app: INestApplication;
  const verifyAccessToken = vi.fn<JwtVerifierService['verifyAccessToken']>();

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [TestAuthController],
      providers: [
        AuthGuard,
        {
          provide: JwtVerifierService,
          useValue: { verifyAccessToken },
        },
      ],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    verifyAccessToken.mockReset();
  });

  it('returns HTTP 401 when Authorization header is missing', async () => {
    await request(app.getHttpServer()).get('/test-auth/me').expect(401);
    expect(verifyAccessToken).not.toHaveBeenCalled();
  });

  it('returns HTTP 401 when Authorization header is not Bearer', async () => {
    await request(app.getHttpServer())
      .get('/test-auth/me')
      .set('Authorization', 'Basic dXNlcjpwYXNz')
      .expect(401);
    expect(verifyAccessToken).not.toHaveBeenCalled();
  });

  it('returns HTTP 401 when Bearer token is empty or malformed', async () => {
    await request(app.getHttpServer())
      .get('/test-auth/me')
      .set('Authorization', 'Bearer   ')
      .expect(401);
    expect(verifyAccessToken).not.toHaveBeenCalled();
  });

  it('returns HTTP 401 when token verification fails (invalid or expired)', async () => {
    verifyAccessToken.mockRejectedValueOnce(
      new UnauthorizedException('Invalid or expired authentication token'),
    );

    await request(app.getHttpServer())
      .get('/test-auth/me')
      .set('Authorization', 'Bearer expired.jwt.token')
      .expect(401);
    expect(verifyAccessToken).toHaveBeenCalledWith('expired.jwt.token');
  });

  it('attaches AuthenticatedUser to request context for valid Bearer tokens', async () => {
    verifyAccessToken.mockResolvedValueOnce({
      userId: 'user-123',
      email: 'admin@school.edu',
      role: 'authenticated',
      claims: {
        sub: 'user-123',
        iss: 'https://example.supabase.co/auth/v1',
        aud: 'authenticated',
        exp: Math.floor(Date.now() / 1000) + 300,
      },
    });

    const response = await request(app.getHttpServer())
      .get('/test-auth/me')
      .set('Authorization', 'Bearer valid.jwt.token')
      .expect(200);

    expect(verifyAccessToken).toHaveBeenCalledWith('valid.jwt.token');
    expect(response.body).toEqual({
      userId: 'user-123',
      email: 'admin@school.edu',
      role: 'authenticated',
    });
  });
});
