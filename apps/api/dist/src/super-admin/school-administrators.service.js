var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, ForbiddenException, Injectable, InternalServerErrorException, NotFoundException, } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { ConfigService } from '@nestjs/config';
import { Prisma } from '../../generated/prisma/client.js';
import { MembershipRole, MembershipStatus, UserStatus, } from '../../generated/prisma/enums.js';
import { SupabaseClientsService } from '../auth/supabase-clients.service.js';
import { buildUserEncryptionData, decryptUserFields, } from '../crypto/encrypted-fields.helper.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
function isUniqueConstraintError(error) {
    return (error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002');
}
let SchoolAdministratorsService = class SchoolAdministratorsService {
    tenantContextService;
    encryptionService;
    supabaseClients;
    inviteRedirectUrl;
    constructor(tenantContextService, encryptionService, supabaseClients, configService) {
        this.tenantContextService = tenantContextService;
        this.encryptionService = encryptionService;
        this.supabaseClients = supabaseClients;
        const configured = configService
            .get('SCHOOL_ADMIN_INVITE_REDIRECT_URL')
            ?.trim();
        this.inviteRedirectUrl = configured || undefined;
    }
    assertSuperAdmin(tenant) {
        if (!tenant.isSuperAdmin) {
            throw new ForbiddenException('Super Admin privileges required');
        }
    }
    emailHash(email) {
        return this.encryptionService.computeBlindIndex(email, {
            tenantId: 'platform',
            entity: 'user',
            field: 'email',
            normalization: 'email',
        });
    }
    async list(tenant, schoolId) {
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
            if (!school)
                throw new NotFoundException('School not found');
            return school.memberships.map((membership) => {
                const user = decryptUserFields(this.encryptionService, membership.user);
                return {
                    id: membership.user.id,
                    membershipId: membership.id,
                    fullName: user.fullName,
                    email: user.email,
                    phone: user.phone,
                    membershipStatus: membership.status,
                    assignedAt: membership.createdAt,
                    provisioning: 'EXISTING_USER',
                };
            });
        });
    }
    async assign(tenant, schoolId, dto) {
        this.assertSuperAdmin(tenant);
        const email = dto.email.trim().toLowerCase();
        const emailHash = this.emailHash(email);
        const preflight = await this.tenantContextService.runInContext(tenant, async (tx) => {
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
        });
        if (!preflight.school)
            throw new NotFoundException('School not found');
        if (preflight.user?.memberships.length) {
            throw new ConflictException('This user already has a School Admin membership for the school.');
        }
        if (preflight.user) {
            if (preflight.user.status !== UserStatus.ACTIVE ||
                preflight.user.isPlatformSuperAdmin) {
                throw new ForbiddenException('This account is not eligible for School Admin assignment.');
            }
            const decrypted = decryptUserFields(this.encryptionService, preflight.user);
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
            throw new ConflictException('Unable to invite this address. It may already belong to an Auth account requiring reconciliation.');
        }
        const authUserId = data.user.id;
        try {
            const encryptedUser = buildUserEncryptionData(this.encryptionService, authUserId, { email, fullName: dto.fullName, phone: dto.phone ?? null });
            return await this.tenantContextService.runInContext(tenant, async (tx) => {
                const school = await tx.school.findUnique({
                    where: { id: schoolId },
                    select: { id: true },
                });
                if (!school)
                    throw new NotFoundException('School not found');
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
                        }),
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
                    provisioning: 'INVITED',
                };
            });
        }
        catch (error) {
            const authCreatedAt = Date.parse(data.user.created_at ?? '');
            const returnedNonce = data.user.user_metadata?.simpluxe_invite_nonce;
            const isDefinitelyCreatedByThisOperation = returnedNonce === inviteNonce &&
                Number.isFinite(authCreatedAt) &&
                authCreatedAt >= inviteStartedAt - 5_000;
            if (!isDefinitelyCreatedByThisOperation) {
                throw new InternalServerErrorException('Invitation could not be completed and requires Auth reconciliation.');
            }
            const compensation = await this.supabaseClients
                .getAdminClient()
                .auth.admin.deleteUser(authUserId)
                .catch(() => ({ error: new Error('Auth compensation failed') }));
            if (compensation.error) {
                throw new InternalServerErrorException('Invitation could not be completed and requires Auth reconciliation.');
            }
            if (isUniqueConstraintError(error)) {
                throw new ConflictException('This user or membership was assigned concurrently.');
            }
            throw error;
        }
    }
    async createMembership(tenant, schoolId, userId, user) {
        try {
            return await this.tenantContextService.runInContext(tenant, async (tx) => {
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
                        }),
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
            });
        }
        catch (error) {
            if (isUniqueConstraintError(error)) {
                throw new ConflictException('This user already has a School Admin membership for the school.');
            }
            throw error;
        }
    }
    async updateStatus(tenant, schoolId, membershipId, dto) {
        this.assertSuperAdmin(tenant);
        if (dto.status !== MembershipStatus.ACTIVE &&
            dto.status !== MembershipStatus.SUSPENDED) {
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
            if (!existing)
                throw new NotFoundException('Administrator membership not found');
            if (existing.user.status !== UserStatus.ACTIVE ||
                existing.user.isPlatformSuperAdmin) {
                throw new ForbiddenException('This account is not eligible for reactivation');
            }
            const membership = existing.status === dto.status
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
                        action: dto.status === MembershipStatus.ACTIVE
                            ? 'SCHOOL_ADMIN_REACTIVATED'
                            : 'SCHOOL_ADMIN_SUSPENDED',
                        entityType: 'SchoolMembership',
                        entityId: membership.id,
                        metadata: this.encryptionService.sanitizeAuditMetadata({
                            role: MembershipRole.SCHOOL_ADMIN,
                            previousStatus: existing.status,
                            status: membership.status,
                        }),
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
};
SchoolAdministratorsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [TenantContextService,
        EncryptionService,
        SupabaseClientsService,
        ConfigService])
], SchoolAdministratorsService);
export { SchoolAdministratorsService };
//# sourceMappingURL=school-administrators.service.js.map