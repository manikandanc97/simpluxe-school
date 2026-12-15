import {
  ConflictException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { ConfigService } from '@nestjs/config';
import { Prisma } from '../../generated/prisma/client.js';
import {
  MembershipRole,
  MembershipStatus,
  UserStatus,
} from '../../generated/prisma/enums.js';
import { SupabaseClientsService } from '../auth/supabase-clients.service.js';
import {
  buildUserEncryptionData,
  decryptUserFields,
} from '../crypto/encrypted-fields.helper.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import type {
  AssignSchoolAdministratorDto,
  UpdateSchoolAdministratorStatusDto,
} from './dto/school-administrators.dto.js';

export interface SchoolAdministratorResult {
  id: string;
  membershipId: string;
  fullName: string;
  email: string;
  phone: string | null;
  membershipStatus: MembershipStatus;
  assignedAt: Date;
  provisioning: 'INVITED' | 'EXISTING_USER';
}

function isUniqueConstraintError(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === 'P2002'
  );
}

@Injectable()
export class SchoolAdministratorsService {
  private readonly inviteRedirectUrl: string | undefined;

  constructor(
    private readonly tenantContextService: TenantContextService,
    private readonly encryptionService: EncryptionService,
    private readonly supabaseClients: SupabaseClientsService,
    configService: ConfigService,
  ) {
    const configured = configService
      .get<string>('SCHOOL_ADMIN_INVITE_REDIRECT_URL')
      ?.trim();
    this.inviteRedirectUrl = configured || undefined;
  }

  private assertSuperAdmin(tenant: TenantContext): void {
    if (!tenant.isSuperAdmin) {
      throw new ForbiddenException('Super Admin privileges required');
    }
  }

  private emailHash(email: string): string {
    return this.encryptionService.computeBlindIndex(email, {
      tenantId: 'platform',
      entity: 'user',
      field: 'email',
      normalization: 'email',
    });
  }

  async list(
    tenant: TenantContext,
    schoolId: string,
  ): Promise<SchoolAdministratorResult[]> {
    this.assertSuperAdmin(tenant);
    return this.tenantContextService.runInContext(tenant, async (tx) => {
      const school = await tx.school.findUnique({
        where: { id: schoolId },
        select: {
          memberships: {
            where: { role: MembershipRole.SCHOOL_ADMIN },
            orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
            select: {
              id: true,
              status: true,
              createdAt: true,
              user: {
                select: {
                  id: true,
                  emailEncrypted: true,
                  fullNameEncrypted: true,
                  phoneEncrypted: true,
                },
              },
            },
          },
        },
      });
      if (!school) throw new NotFoundException('School not found');

      return school.memberships.map((membership) => {
        const user = decryptUserFields(
          this.encryptionService,
          membership.user,
        );
        return {
          id: membership.user.id,
          membershipId: membership.id,
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
          membershipStatus: membership.status,
          assignedAt: membership.createdAt,
          provisioning: 'EXISTING_USER' as const,
        };
      });
    });
  }

  async assign(
    tenant: TenantContext,
    schoolId: string,
    dto: AssignSchoolAdministratorDto,
  ): Promise<SchoolAdministratorResult> {
    this.assertSuperAdmin(tenant);
    const email = dto.email.trim().toLowerCase();
    const emailHash = this.emailHash(email);

    const preflight = await this.tenantContextService.runInContext(
      tenant,
      async (tx) => {
        const [school, user] = await Promise.all([
          tx.school.findUnique({ where: { id: schoolId }, select: { id: true } }),
          tx.user.findUnique({
            where: { emailHash },
            select: {
              id: true,
              emailEncrypted: true,
              fullNameEncrypted: true,
              phoneEncrypted: true,
              status: true,
              isPlatformSuperAdmin: true,
              memberships: {
                where: { schoolId, role: MembershipRole.SCHOOL_ADMIN },
                select: { id: true },
                take: 1,
              },
            },
          }),
        ]);
        return { school, user };
      },
    );

    if (!preflight.school) throw new NotFoundException('School not found');
    if (preflight.user?.memberships.length) {
      throw new ConflictException(
        'This user already has a School Admin membership for the school.',
      );
    }

    if (preflight.user) {
      if (
        preflight.user.status !== UserStatus.ACTIVE ||
        preflight.user.isPlatformSuperAdmin
      ) {
        throw new ForbiddenException(
          'This account is not eligible for School Admin assignment.',
        );
      }
      const decrypted = decryptUserFields(
        this.encryptionService,
        preflight.user,
      );
      return this.createMembership(tenant, schoolId, preflight.user.id, {
        ...decrypted,
        provisioning: 'EXISTING_USER',
      });
    }

    const inviteNonce = randomUUID();
    const inviteStartedAt = Date.now();
    const inviteOptions = {
      data: {
        simpluxe_role: MembershipRole.SCHOOL_ADMIN,
        school_id: schoolId,
        simpluxe_invite_nonce: inviteNonce,
      },
      ...(this.inviteRedirectUrl
        ? { redirectTo: this.inviteRedirectUrl }
        : {}),
    };
    const { data, error } = await this.supabaseClients
      .getAdminClient()
      .auth.admin.inviteUserByEmail(email, inviteOptions);

    if (error || !data.user?.id) {
      throw new ConflictException(
        'Unable to invite this address. It may already belong to an Auth account requiring reconciliation.',
      );
    }

    const authUserId = data.user.id;
    try {
      const encryptedUser = buildUserEncryptionData(
        this.encryptionService,
        authUserId,
        { email, fullName: dto.fullName, phone: dto.phone ?? null },
      );

      return await this.tenantContextService.runInContext(
        tenant,
        async (tx) => {
          const school = await tx.school.findUnique({
            where: { id: schoolId },
            select: { id: true },
          });
          if (!school) throw new NotFoundException('School not found');

          const user = await tx.user.create({
            data: {
              id: authUserId,
              ...encryptedUser,
              isPlatformSuperAdmin: false,
              status: UserStatus.ACTIVE,
            },
          });
          const membership = await tx.schoolMembership.create({
            data: {
              schoolId,
              userId: user.id,
              role: MembershipRole.SCHOOL_ADMIN,
              status: MembershipStatus.ACTIVE,
              invitedBy: tenant.user.id,
            },
          });
          await tx.auditLog.create({
            data: {
              schoolId,
              actorUserId: tenant.user.id,
              action: 'SCHOOL_ADMIN_INVITED',
              entityType: 'SchoolMembership',
              entityId: membership.id,
              metadata: this.encryptionService.sanitizeAuditMetadata({
                role: MembershipRole.SCHOOL_ADMIN,
                status: MembershipStatus.ACTIVE,
                provisioning: 'INVITED',
                encrypted: true,
              }) as Prisma.InputJsonValue,
            },
          });
          return {
            id: user.id,
            membershipId: membership.id,
            fullName: dto.fullName,
            email,
            phone: dto.phone ?? null,
            membershipStatus: membership.status,
            assignedAt: membership.createdAt,
            provisioning: 'INVITED' as const,
          };
        },
      );
    } catch (error) {
      const authCreatedAt = Date.parse(data.user.created_at ?? '');
      const returnedNonce = data.user.user_metadata?.simpluxe_invite_nonce;
      const isDefinitelyCreatedByThisOperation =
        returnedNonce === inviteNonce &&
        Number.isFinite(authCreatedAt) &&
        authCreatedAt >= inviteStartedAt - 5_000;
      if (!isDefinitelyCreatedByThisOperation) {
        throw new InternalServerErrorException(
          'Invitation could not be completed and requires Auth reconciliation.',
        );
      }
      const compensation = await this.supabaseClients
        .getAdminClient()
        .auth.admin.deleteUser(authUserId)
        .catch(() => ({ error: new Error('Auth compensation failed') }));
      if (compensation.error) {
        throw new InternalServerErrorException(
          'Invitation could not be completed and requires Auth reconciliation.',
        );
      }
      if (isUniqueConstraintError(error)) {
        throw new ConflictException(
          'This user or membership was assigned concurrently.',
        );
      }
      throw error;
    }
  }

  private async createMembership(
    tenant: TenantContext,
    schoolId: string,
    userId: string,
    user: {
      fullName: string;
      email: string;
      phone: string | null;
      provisioning: 'EXISTING_USER';
    },
  ): Promise<SchoolAdministratorResult> {
    try {
      return await this.tenantContextService.runInContext(
        tenant,
        async (tx) => {
          const membership = await tx.schoolMembership.create({
            data: {
              schoolId,
              userId,
              role: MembershipRole.SCHOOL_ADMIN,
              status: MembershipStatus.ACTIVE,
              invitedBy: tenant.user.id,
            },
          });
          await tx.auditLog.create({
            data: {
              schoolId,
              actorUserId: tenant.user.id,
              action: 'SCHOOL_ADMIN_ASSIGNED',
              entityType: 'SchoolMembership',
              entityId: membership.id,
              metadata: this.encryptionService.sanitizeAuditMetadata({
                role: MembershipRole.SCHOOL_ADMIN,
                status: MembershipStatus.ACTIVE,
                provisioning: user.provisioning,
              }) as Prisma.InputJsonValue,
            },
          });
          return {
            id: userId,
            membershipId: membership.id,
            fullName: user.fullName,
            email: user.email,
            phone: user.phone,
            membershipStatus: membership.status,
            assignedAt: membership.createdAt,
            provisioning: user.provisioning,
          };
        },
      );
    } catch (error) {
      if (isUniqueConstraintError(error)) {
        throw new ConflictException(
          'This user already has a School Admin membership for the school.',
        );
      }
      throw error;
    }
  }

  async updateStatus(
    tenant: TenantContext,
    schoolId: string,
    membershipId: string,
    dto: UpdateSchoolAdministratorStatusDto,
  ): Promise<SchoolAdministratorResult> {
    this.assertSuperAdmin(tenant);
    if (
      dto.status !== MembershipStatus.ACTIVE &&
      dto.status !== MembershipStatus.SUSPENDED
    ) {
      throw new ForbiddenException('Unsupported membership status transition');
    }

    return this.tenantContextService.runInContext(tenant, async (tx) => {
      const existing = await tx.schoolMembership.findFirst({
        where: {
          id: membershipId,
          schoolId,
          role: MembershipRole.SCHOOL_ADMIN,
        },
        select: {
          id: true,
          status: true,
          createdAt: true,
          user: {
            select: {
              id: true,
              emailEncrypted: true,
              fullNameEncrypted: true,
              phoneEncrypted: true,
              status: true,
              isPlatformSuperAdmin: true,
            },
          },
        },
      });
      if (!existing) throw new NotFoundException('Administrator membership not found');
      if (
        existing.user.status !== UserStatus.ACTIVE ||
        existing.user.isPlatformSuperAdmin
      ) {
        throw new ForbiddenException('This account is not eligible for reactivation');
      }

      const membership =
        existing.status === dto.status
          ? existing
          : await tx.schoolMembership.update({
              where: { id: membershipId },
              data: { status: dto.status },
              select: { id: true, status: true, createdAt: true },
            });

      if (existing.status !== dto.status) {
        await tx.auditLog.create({
          data: {
            schoolId,
            actorUserId: tenant.user.id,
            action:
              dto.status === MembershipStatus.ACTIVE
                ? 'SCHOOL_ADMIN_REACTIVATED'
                : 'SCHOOL_ADMIN_SUSPENDED',
            entityType: 'SchoolMembership',
            entityId: membership.id,
            metadata: this.encryptionService.sanitizeAuditMetadata({
              role: MembershipRole.SCHOOL_ADMIN,
              previousStatus: existing.status,
              status: membership.status,
            }) as Prisma.InputJsonValue,
          },
        });
      }

      const user = decryptUserFields(this.encryptionService, existing.user);
      return {
        id: existing.user.id,
        membershipId: membership.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        membershipStatus: membership.status,
        assignedAt: membership.createdAt,
        provisioning: 'EXISTING_USER',
      };
    });
  }
}
