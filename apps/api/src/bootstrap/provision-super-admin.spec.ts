import type { SupabaseClient } from '@supabase/supabase-js';
import type { PrismaClient } from '../../generated/prisma/client.js';
import { UserStatus } from '../../generated/prisma/enums.js';
import { createTestEncryptionService } from '../crypto/crypto-test.helpers.js';
import {
  provisionSuperAdmin,
  validateBootstrapEnv,
} from './provision-super-admin.js';

describe('provisionSuperAdmin', () => {
  const authUserId = '11111111-1111-4111-8111-111111111111';

  function createMockDeps() {
    const listUsers = vi.fn();
    const createUser = vi.fn();
    const updateUserById = vi.fn();
    const deleteUser = vi.fn();

    const findUnique = vi.fn();
    const create = vi.fn();
    const encryption = createTestEncryptionService();

    const supabaseAdmin = {
      auth: {
        admin: {
          listUsers,
          createUser,
          updateUserById,
          deleteUser,
        },
      },
    } as unknown as SupabaseClient;

    const prisma = {
      user: {
        findUnique,
        create,
      },
    } as unknown as PrismaClient;

    return {
      supabaseAdmin,
      prisma,
      encryption,
      mocks: {
        listUsers,
        createUser,
        updateUserById,
        deleteUser,
        findUnique,
        create,
      },
    };
  }

  it('validates bootstrap env requires DIRECT_URL, SUPABASE_URL, and SUPABASE_SERVICE_ROLE_KEY', () => {
    expect(() =>
      validateBootstrapEnv({
        DIRECT_URL: 'postgresql://postgres:secret@host:5432/postgres',
        SUPABASE_URL: 'https://example.supabase.co',
        SUPABASE_SERVICE_ROLE_KEY: 'sb_secret_key',
      }),
    ).not.toThrow();

    expect(() =>
      validateBootstrapEnv({
        SUPABASE_URL: 'https://example.supabase.co',
        SUPABASE_SERVICE_ROLE_KEY: 'sb_secret_key',
      }),
    ).toThrow('Missing required environment variable: DIRECT_URL');
  });

  it('provisions a fresh Supabase Auth identity and encrypted ACTIVE Super Admin app.users row', async () => {
    const { supabaseAdmin, prisma, encryption, mocks } = createMockDeps();
    mocks.listUsers.mockResolvedValueOnce({
      data: { users: [] },
      error: null,
    });
    mocks.createUser.mockResolvedValueOnce({
      data: { user: { id: authUserId, email: 'admin@school.edu' } },
      error: null,
    });
    mocks.findUnique.mockResolvedValueOnce(null).mockResolvedValueOnce(null);
    mocks.create.mockImplementationOnce(
      async ({ data }: { data: Record<string, unknown> }) => ({
        id: authUserId,
        email: data.email,
        emailEncrypted: data.emailEncrypted,
        fullName: data.fullName,
        fullNameEncrypted: data.fullNameEncrypted,
      }),
    );

    const result = await provisionSuperAdmin(
      { email: 'Admin@School.edu', password: 'strong-password-123' },
      { supabaseAdmin, prisma, encryption },
    );

    expect(result).toEqual({
      userId: authUserId,
      email: 'admin@school.edu',
      createdAuthUser: true,
      createdAppUser: true,
    });
    expect(mocks.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          id: authUserId,
          emailEncrypted: expect.stringMatching(/^enc:v1:/),
          emailHash: expect.stringMatching(/^v1:[0-9a-f]{64}$/),
          fullNameEncrypted: expect.stringMatching(/^enc:v1:/),
          status: UserStatus.ACTIVE,
          isPlatformSuperAdmin: true,
        }),
      }),
    );
  });

  it('rolls back newly created Supabase Auth user if app.users insert fails', async () => {
    const { supabaseAdmin, prisma, encryption, mocks } = createMockDeps();
    mocks.listUsers.mockResolvedValueOnce({
      data: { users: [] },
      error: null,
    });
    mocks.createUser.mockResolvedValueOnce({
      data: { user: { id: authUserId, email: 'admin@school.edu' } },
      error: null,
    });
    mocks.findUnique.mockResolvedValueOnce(null).mockResolvedValueOnce(null);
    mocks.create.mockRejectedValueOnce(new Error('DB constraint error'));
    mocks.deleteUser.mockResolvedValueOnce({ data: {}, error: null });

    await expect(
      provisionSuperAdmin(
        { email: 'admin@school.edu', password: 'strong-password-123' },
        { supabaseAdmin, prisma, encryption },
      ),
    ).rejects.toThrow('DB constraint error');

    expect(mocks.deleteUser).toHaveBeenCalledWith(authUserId);
  });

  it('recovers idempotently when Supabase Auth user exists but app.users row is missing', async () => {
    const { supabaseAdmin, prisma, encryption, mocks } = createMockDeps();
    mocks.listUsers.mockResolvedValueOnce({
      data: { users: [{ id: authUserId, email: 'admin@school.edu' }] },
      error: null,
    });
    mocks.updateUserById.mockResolvedValueOnce({
      data: { user: { id: authUserId } },
      error: null,
    });
    mocks.findUnique.mockResolvedValueOnce(null).mockResolvedValueOnce(null);
    mocks.create.mockImplementationOnce(
      async ({ data }: { data: Record<string, unknown> }) => ({
        id: authUserId,
        email: data.email,
        emailEncrypted: data.emailEncrypted,
        fullName: data.fullName,
        fullNameEncrypted: data.fullNameEncrypted,
      }),
    );

    const result = await provisionSuperAdmin(
      { email: 'admin@school.edu', password: 'strong-password-123' },
      { supabaseAdmin, prisma, encryption },
    );

    expect(result).toEqual({
      userId: authUserId,
      email: 'admin@school.edu',
      createdAuthUser: false,
      createdAppUser: true,
    });
    expect(mocks.deleteUser).not.toHaveBeenCalled();
  });

  it('succeeds idempotently when active Super Admin already exists in both Auth and app.users', async () => {
    const { supabaseAdmin, prisma, encryption, mocks } = createMockDeps();
    mocks.listUsers.mockResolvedValueOnce({
      data: { users: [{ id: authUserId, email: 'admin@school.edu' }] },
      error: null,
    });
    mocks.updateUserById.mockResolvedValueOnce({
      data: { user: { id: authUserId } },
      error: null,
    });
    mocks.findUnique.mockResolvedValueOnce({
      id: authUserId,
      ...encryption.encrypt ? {
        emailEncrypted: encryption.encrypt('admin@school.edu', {
          tenantId: 'platform',
          entity: 'user',
          recordId: authUserId,
          field: 'email',
        }),
        fullNameEncrypted: encryption.encrypt('Platform Super Admin', {
          tenantId: 'platform',
          entity: 'user',
          recordId: authUserId,
          field: 'fullName',
        }),
      } : {},
      status: UserStatus.ACTIVE,
      isPlatformSuperAdmin: true,
    });

    const result = await provisionSuperAdmin(
      { email: 'admin@school.edu', password: 'strong-password-123' },
      { supabaseAdmin, prisma, encryption },
    );

    expect(result).toEqual({
      userId: authUserId,
      email: 'admin@school.edu',
      createdAuthUser: false,
      createdAppUser: false,
    });
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it('rejects conflicting non-super-admin or disabled existing app.users records', async () => {
    const { supabaseAdmin, prisma, encryption, mocks } = createMockDeps();
    mocks.listUsers.mockResolvedValueOnce({
      data: { users: [{ id: authUserId, email: 'admin@school.edu' }] },
      error: null,
    });
    mocks.updateUserById.mockResolvedValueOnce({
      data: { user: { id: authUserId } },
      error: null,
    });
    mocks.findUnique.mockResolvedValueOnce({
      id: authUserId,
      email: 'admin@school.edu',
      emailEncrypted: null,
      fullName: 'Platform Super Admin',
      fullNameEncrypted: null,
      status: UserStatus.ACTIVE,
      isPlatformSuperAdmin: false,
    });

    await expect(
      provisionSuperAdmin(
        { email: 'admin@school.edu', password: 'strong-password-123' },
        { supabaseAdmin, prisma, encryption },
      ),
    ).rejects.toThrow(
      'Existing app.users record is not an active Platform Super Admin',
    );
  });
});
