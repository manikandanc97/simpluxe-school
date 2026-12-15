import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/client.js';
import { UserStatus } from '../../generated/prisma/enums.js';
import { loadCryptoConfig } from '../crypto/crypto.config.js';
import {
  buildUserEncryptionData,
  decryptUserFields,
} from '../crypto/encrypted-fields.helper.js';
import { EncryptionService } from '../crypto/encryption.service.js';

export interface ProvisionSuperAdminInput {
  email: string;
  password: string;
  fullName?: string;
}

export interface ProvisionSuperAdminDeps {
  supabaseAdmin: SupabaseClient;
  prisma: PrismaClient;
  encryption: EncryptionService;
}

export interface ProvisionSuperAdminResult {
  userId: string;
  email: string;
  createdAuthUser: boolean;
  createdAppUser: boolean;
}

export function validateBootstrapEnv(env: Record<string, string | undefined>): {
  directUrl: string;
  supabaseUrl: string;
  serviceRoleKey: string;
} {
  const required = [
    'DIRECT_URL',
    'SUPABASE_URL',
    'SUPABASE_SERVICE_ROLE_KEY',
  ] as const;

  for (const key of required) {
    const val = env[key]?.trim();
    if (!val) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
    if (val.includes('<') && val.includes('>')) {
      throw new Error(
        `Environment variable ${key} contains an unreplaced placeholder`,
      );
    }
  }

  return {
    directUrl: env.DIRECT_URL!.trim(),
    supabaseUrl: env.SUPABASE_URL!.trim().replace(/\/+$/, ''),
    serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY!.trim(),
  };
}

export function createBootstrapClients(
  env: Record<string, string | undefined>,
): ProvisionSuperAdminDeps {
  const { directUrl, supabaseUrl, serviceRoleKey } = validateBootstrapEnv(env);

  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  // Explicit bootstrap-only privileged connection via DIRECT_URL.
  const adapter = new PrismaPg({ connectionString: directUrl });
  const prisma = new PrismaClient({ adapter });
  const encryption = new EncryptionService(loadCryptoConfig(env));

  return { supabaseAdmin, prisma, encryption };
}

async function findSupabaseUserByEmail(
  supabaseAdmin: SupabaseClient,
  email: string,
): Promise<{ id: string; email?: string } | null> {
  let page = 1;
  const perPage = 200;

  while (true) {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({
      page,
      perPage,
    });
    if (error) {
      throw new Error('Failed to query Supabase Auth users during bootstrap');
    }

    const match = data.users.find(
      (u) => u.email?.toLowerCase() === email.toLowerCase(),
    );
    if (match) {
      return { id: match.id, email: match.email };
    }

    if (data.users.length < perPage) {
      return null;
    }
    page += 1;
  }
}

export async function provisionSuperAdmin(
  input: ProvisionSuperAdminInput,
  deps: ProvisionSuperAdminDeps,
): Promise<ProvisionSuperAdminResult> {
  const email = input.email.trim().toLowerCase();
  const fullName = input.fullName?.trim() || 'Platform Super Admin';

  if (!email || !email.includes('@')) {
    throw new Error('A valid email address is required');
  }
  if (!input.password || input.password.length < 8) {
    throw new Error('Password must be at least 8 characters');
  }

  let authUserId: string;
  let createdAuthUser = false;

  const existingAuthUser = await findSupabaseUserByEmail(
    deps.supabaseAdmin,
    email,
  );

  if (existingAuthUser) {
    authUserId = existingAuthUser.id;
    const { error: updateError } =
      await deps.supabaseAdmin.auth.admin.updateUserById(authUserId, {
        password: input.password,
        email_confirm: true,
      });
    if (updateError) {
      throw new Error('Failed to update existing Supabase Auth identity');
    }
  } else {
    const { data: created, error: createError } =
      await deps.supabaseAdmin.auth.admin.createUser({
        email,
        password: input.password,
        email_confirm: true,
      });

    if (createError || !created.user?.id) {
      throw new Error('Failed to create Supabase Auth identity');
    }

    authUserId = created.user.id;
    createdAuthUser = true;
  }

  try {
    const existingById = await deps.prisma.user.findUnique({
      where: { id: authUserId },
      select: {
        id: true,
        emailEncrypted: true,
        fullNameEncrypted: true,
        status: true,
        isPlatformSuperAdmin: true,
      },
    });

    if (existingById) {
      if (
        !existingById.isPlatformSuperAdmin ||
        existingById.status !== UserStatus.ACTIVE
      ) {
        throw new Error(
          'Existing app.users record is not an active Platform Super Admin',
        );
      }

      const decryptedExisting = decryptUserFields(deps.encryption, existingById);
      return {
        userId: existingById.id,
        email: decryptedExisting.email,
        createdAuthUser,
        createdAppUser: false,
      };
    }

    const emailHash = deps.encryption.computeBlindIndex(email, {
      tenantId: 'platform',
      entity: 'user',
      field: 'email',
      normalization: 'email',
    });

    const existingByEmail = await deps.prisma.user.findUnique({
      where: { emailHash },
      select: { id: true },
    });

    if (existingByEmail && existingByEmail.id !== authUserId) {
      throw new Error(
        'Existing app.users record has a conflicting user ID for this email',
      );
    }

    const encryptedUserData = buildUserEncryptionData(
      deps.encryption,
      authUserId,
      {
        email,
        fullName,
      },
    );

    const createdUser = await deps.prisma.user.create({
      data: {
        id: authUserId,
        emailEncrypted: encryptedUserData.emailEncrypted,
        emailHash: encryptedUserData.emailHash,
        fullNameEncrypted: encryptedUserData.fullNameEncrypted,
        status: UserStatus.ACTIVE,
        isPlatformSuperAdmin: true,
      },
      select: {
        id: true,
        emailEncrypted: true,
        fullNameEncrypted: true,
      },
    });

    const decryptedCreated = decryptUserFields(deps.encryption, createdUser);

    return {
      userId: createdUser.id,
      email: decryptedCreated.email,
      createdAuthUser,
      createdAppUser: true,
    };
  } catch (error) {
    if (createdAuthUser) {
      try {
        await deps.supabaseAdmin.auth.admin.deleteUser(authUserId);
      } catch {
        // Best-effort rollback of newly created Auth user on DB failure.
      }
    }
    throw error;
  }
}
