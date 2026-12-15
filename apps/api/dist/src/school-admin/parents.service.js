var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { randomUUID } from 'node:crypto';
import { BadRequestException, ConflictException, ForbiddenException, Injectable, InternalServerErrorException, NotFoundException, } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import { EnrollmentStatus, MembershipRole, MembershipStatus, ParentRelationship, UserStatus, } from '../../generated/prisma/enums.js';
import { SupabaseClientsService } from '../auth/supabase-clients.service.js';
import { buildUserEncryptionData, decryptStudentFields, decryptUserFields, } from '../crypto/encrypted-fields.helper.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import { ParentStatusFilter, } from './dto/parents.dto.js';
function isUniqueConstraintError(error) {
    return (error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002');
}
const PARENT_INCLUDE_SELECT = {
    id: true,
    status: true,
    createdAt: true,
    updatedAt: true,
    user: {
        select: {
            id: true,
            emailEncrypted: true,
            fullNameEncrypted: true,
            phoneEncrypted: true,
        },
    },
    parentLinks: {
        orderBy: [{ isPrimary: 'desc' }, { createdAt: 'asc' }],
        select: {
            id: true,
            studentId: true,
            relationship: true,
            isPrimary: true,
            createdAt: true,
            student: {
                select: {
                    id: true,
                    admissionNoEncrypted: true,
                    firstNameEncrypted: true,
                    lastNameEncrypted: true,
                    status: true,
                    enrollments: {
                        where: { status: EnrollmentStatus.ACTIVE },
                        orderBy: [{ createdAt: 'desc' }],
                        take: 1,
                        select: {
                            section: {
                                select: {
                                    name: true,
                                    class: {
                                        select: {
                                            name: true,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
    },
};
let ParentsService = class ParentsService {
    tenantContextService;
    encryptionService;
    supabaseClients;
    constructor(tenantContextService, encryptionService, supabaseClients) {
        this.tenantContextService = tenantContextService;
        this.encryptionService = encryptionService;
        this.supabaseClients = supabaseClients;
    }
    assertSchoolAdmin(tenant) {
        if (tenant.isSuperAdmin ||
            !tenant.activeSchoolId ||
            !tenant.activeRoles.includes(MembershipRole.SCHOOL_ADMIN)) {
            throw new ForbiddenException('School Admin access required');
        }
        return tenant.activeSchoolId;
    }
    emailHash(email) {
        return this.encryptionService.computeBlindIndex(email, {
            tenantId: 'platform',
            entity: 'user',
            field: 'email',
            normalization: 'email',
        });
    }
    mapLinkedStudent(schoolId, link) {
        const decryptedStudent = decryptStudentFields(this.encryptionService, {
            ...link.student,
            schoolId: link.student.schoolId ?? schoolId,
        });
        const activeEnrollment = link.student.enrollments?.[0] ?? null;
        return {
            linkId: link.id,
            studentId: link.studentId,
            admissionNo: decryptedStudent.admissionNo,
            fullName: `${decryptedStudent.firstName} ${decryptedStudent.lastName}`.trim(),
            studentStatus: link.student.status,
            relationship: link.relationship,
            isPrimary: link.isPrimary,
            className: activeEnrollment?.section.class.name ?? null,
            sectionName: activeEnrollment?.section.name ?? null,
            createdAt: link.createdAt,
        };
    }
    mapParentMembership(schoolId, membership) {
        const user = decryptUserFields(this.encryptionService, membership.user);
        const rawLinks = Array.isArray(membership.parentLinks)
            ? membership.parentLinks
            : [];
        return {
            id: membership.user.id,
            membershipId: membership.id,
            fullName: user.fullName,
            email: user.email,
            phone: user.phone,
            membershipStatus: membership.status,
            createdAt: membership.createdAt,
            updatedAt: membership.updatedAt,
            linkedStudents: rawLinks.map((link) => this.mapLinkedStudent(schoolId, link)),
        };
    }
    async list(tenant, query) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const memberships = await tx.schoolMembership.findMany({
                where: {
                    schoolId,
                    role: MembershipRole.PARENT,
                },
                orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
                select: PARENT_INCLUDE_SELECT,
            });
            const allParents = memberships.map((membership) => this.mapParentMembership(schoolId, membership));
            const activeParentsCount = allParents.filter((parent) => parent.membershipStatus === MembershipStatus.ACTIVE).length;
            const distinctLinkedStudentIds = new Set();
            for (const parent of allParents) {
                for (const link of parent.linkedStudents) {
                    distinctLinkedStudentIds.add(link.studentId);
                }
            }
            const summary = {
                totalParents: allParents.length,
                activeParents: activeParentsCount,
                linkedStudents: distinctLinkedStudentIds.size,
            };
            const statusFilter = query.status ?? ParentStatusFilter.ALL;
            const searchTerm = query.search?.trim().toLowerCase() ?? '';
            const filtered = allParents.filter((parent) => {
                if (statusFilter !== ParentStatusFilter.ALL &&
                    parent.membershipStatus !==
                        statusFilter) {
                    return false;
                }
                if (!searchTerm)
                    return true;
                return (parent.fullName.toLowerCase().includes(searchTerm) ||
                    parent.email.toLowerCase().includes(searchTerm) ||
                    (parent.phone?.toLowerCase().includes(searchTerm) ?? false) ||
                    parent.linkedStudents.some((student) => student.fullName.toLowerCase().includes(searchTerm) ||
                        student.admissionNo.toLowerCase().includes(searchTerm)));
            });
            const pageSize = query.pageSize ?? 10;
            const totalItems = filtered.length;
            const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
            const page = Math.min(query.page ?? 1, totalPages);
            const startIndex = (page - 1) * pageSize;
            return {
                summary,
                pagination: {
                    page,
                    pageSize,
                    totalItems,
                    totalPages,
                },
                items: filtered.slice(startIndex, startIndex + pageSize),
            };
        });
    }
    async listSelectableStudents(tenant) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const students = await tx.student.findMany({
                where: { schoolId },
                orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
                select: {
                    id: true,
                    admissionNoEncrypted: true,
                    firstNameEncrypted: true,
                    lastNameEncrypted: true,
                    status: true,
                    enrollments: {
                        where: { status: EnrollmentStatus.ACTIVE },
                        orderBy: [{ createdAt: 'desc' }],
                        take: 1,
                        select: {
                            section: {
                                select: {
                                    name: true,
                                    class: {
                                        select: { name: true },
                                    },
                                },
                            },
                        },
                    },
                },
            });
            return students.map((student) => {
                const decrypted = decryptStudentFields(this.encryptionService, {
                    ...student,
                    schoolId,
                });
                const enrollment = student.enrollments[0] ?? null;
                return {
                    id: student.id,
                    admissionNo: decrypted.admissionNo,
                    fullName: `${decrypted.firstName} ${decrypted.lastName}`.trim(),
                    status: student.status,
                    className: enrollment?.section.class.name ?? null,
                    sectionName: enrollment?.section.name ?? null,
                };
            });
        });
    }
    async findOne(tenant, membershipId) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const membership = await tx.schoolMembership.findFirst({
                where: {
                    id: membershipId,
                    schoolId,
                    role: MembershipRole.PARENT,
                },
                select: PARENT_INCLUDE_SELECT,
            });
            if (!membership) {
                throw new NotFoundException('Parent not found.');
            }
            return this.mapParentMembership(schoolId, membership);
        });
    }
    async create(tenant, dto) {
        const schoolId = this.assertSchoolAdmin(tenant);
        const email = dto.email.trim().toLowerCase();
        const emailHash = this.emailHash(email);
        const preflight = await this.tenantContextService.runInContext(tenant, async (tx) => {
            const [school, user, student] = await Promise.all([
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
                            where: { schoolId, role: MembershipRole.PARENT },
                            select: { id: true },
                            take: 1,
                        },
                    },
                }),
                dto.studentId
                    ? tx.student.findFirst({
                        where: { id: dto.studentId, schoolId },
                        select: { id: true },
                    })
                    : Promise.resolve(null),
            ]);
            return { school, user, student };
        });
        if (!preflight.school) {
            throw new NotFoundException('School not found.');
        }
        if (dto.studentId && !preflight.student) {
            throw new NotFoundException('Selected student was not found in this school.');
        }
        if (preflight.user?.memberships.length) {
            throw new ConflictException('This user already has a Parent membership for this school.');
        }
        if (preflight.user) {
            if (preflight.user.status !== UserStatus.ACTIVE ||
                preflight.user.isPlatformSuperAdmin) {
                throw new ForbiddenException('This account is not eligible for Parent assignment.');
            }
            try {
                return await this.tenantContextService.runInContext(tenant, async (tx) => {
                    const membershipId = randomUUID();
                    await tx.schoolMembership.create({
                        data: {
                            id: membershipId,
                            schoolId,
                            userId: preflight.user.id,
                            role: MembershipRole.PARENT,
                            status: MembershipStatus.ACTIVE,
                            invitedBy: tenant.user.id,
                        },
                    });
                    if (dto.studentId) {
                        const link = await tx.parentStudent.create({
                            data: {
                                schoolId,
                                parentMembershipId: membershipId,
                                studentId: dto.studentId,
                                relationship: dto.relationship ?? ParentRelationship.GUARDIAN,
                                isPrimary: dto.isPrimary ?? false,
                            },
                        });
                        await tx.auditLog.create({
                            data: {
                                schoolId,
                                actorUserId: tenant.user.id,
                                action: 'PARENT_STUDENT_LINKED',
                                entityType: 'ParentStudent',
                                entityId: link.id,
                                metadata: this.encryptionService.sanitizeAuditMetadata({
                                    relationship: link.relationship,
                                    isPrimary: link.isPrimary,
                                }),
                            },
                        });
                    }
                    await tx.auditLog.create({
                        data: {
                            schoolId,
                            actorUserId: tenant.user.id,
                            action: 'PARENT_ASSIGNED',
                            entityType: 'SchoolMembership',
                            entityId: membershipId,
                            metadata: this.encryptionService.sanitizeAuditMetadata({
                                role: MembershipRole.PARENT,
                                status: MembershipStatus.ACTIVE,
                                provisioning: 'EXISTING_USER',
                                initialStudentLinked: Boolean(dto.studentId),
                            }),
                        },
                    });
                    const created = await tx.schoolMembership.findFirstOrThrow({
                        where: { id: membershipId, schoolId },
                        select: PARENT_INCLUDE_SELECT,
                    });
                    return {
                        ...this.mapParentMembership(schoolId, created),
                        provisioning: 'EXISTING_USER',
                    };
                });
            }
            catch (error) {
                if (isUniqueConstraintError(error)) {
                    throw new ConflictException('This user already has a Parent membership for this school.');
                }
                throw error;
            }
        }
        const provisionNonce = randomUUID();
        const provisionStartedAt = Date.now();
        const { data, error } = await this.supabaseClients
            .getAdminClient()
            .auth.admin.createUser({
            email,
            email_confirm: true,
            user_metadata: {
                simpluxe_role: MembershipRole.PARENT,
                school_id: schoolId,
                simpluxe_provision_nonce: provisionNonce,
            },
        });
        if (error || !data.user?.id) {
            throw new ConflictException('Unable to provision this Google email. It may already belong to an Auth account requiring reconciliation.');
        }
        const authUserId = data.user.id;
        try {
            const encryptedUser = buildUserEncryptionData(this.encryptionService, authUserId, {
                email,
                fullName: dto.fullName,
                phone: dto.phone ?? null,
            });
            return await this.tenantContextService.runInContext(tenant, async (tx) => {
                const school = await tx.school.findUnique({
                    where: { id: schoolId },
                    select: { id: true },
                });
                if (!school) {
                    throw new NotFoundException('School not found.');
                }
                if (dto.studentId) {
                    const student = await tx.student.findFirst({
                        where: { id: dto.studentId, schoolId },
                        select: { id: true },
                    });
                    if (!student) {
                        throw new NotFoundException('Selected student was not found in this school.');
                    }
                }
                const user = await tx.user.create({
                    data: {
                        id: authUserId,
                        ...encryptedUser,
                        isPlatformSuperAdmin: false,
                        status: UserStatus.ACTIVE,
                    },
                });
                const membershipId = randomUUID();
                await tx.schoolMembership.create({
                    data: {
                        id: membershipId,
                        schoolId,
                        userId: user.id,
                        role: MembershipRole.PARENT,
                        status: MembershipStatus.ACTIVE,
                        invitedBy: tenant.user.id,
                    },
                });
                if (dto.studentId) {
                    const link = await tx.parentStudent.create({
                        data: {
                            schoolId,
                            parentMembershipId: membershipId,
                            studentId: dto.studentId,
                            relationship: dto.relationship ?? ParentRelationship.GUARDIAN,
                            isPrimary: dto.isPrimary ?? false,
                        },
                    });
                    await tx.auditLog.create({
                        data: {
                            schoolId,
                            actorUserId: tenant.user.id,
                            action: 'PARENT_STUDENT_LINKED',
                            entityType: 'ParentStudent',
                            entityId: link.id,
                            metadata: this.encryptionService.sanitizeAuditMetadata({
                                relationship: link.relationship,
                                isPrimary: link.isPrimary,
                            }),
                        },
                    });
                }
                await tx.auditLog.create({
                    data: {
                        schoolId,
                        actorUserId: tenant.user.id,
                        action: 'PARENT_PROVISIONED',
                        entityType: 'SchoolMembership',
                        entityId: membershipId,
                        metadata: this.encryptionService.sanitizeAuditMetadata({
                            role: MembershipRole.PARENT,
                            status: MembershipStatus.ACTIVE,
                            provisioning: 'PROVISIONED',
                            encrypted: true,
                            initialStudentLinked: Boolean(dto.studentId),
                        }),
                    },
                });
                const created = await tx.schoolMembership.findFirstOrThrow({
                    where: { id: membershipId, schoolId },
                    select: PARENT_INCLUDE_SELECT,
                });
                return {
                    ...this.mapParentMembership(schoolId, created),
                    provisioning: 'PROVISIONED',
                };
            });
        }
        catch (error) {
            const authCreatedAt = Date.parse(data.user.created_at ?? '');
            const returnedNonce = data.user.user_metadata?.simpluxe_provision_nonce;
            const isDefinitelyCreatedByThisOperation = returnedNonce === provisionNonce &&
                Number.isFinite(authCreatedAt) &&
                authCreatedAt >= provisionStartedAt - 5_000;
            if (!isDefinitelyCreatedByThisOperation) {
                throw new InternalServerErrorException('Parent provisioning could not be completed and requires Auth reconciliation.');
            }
            const compensation = await this.supabaseClients
                .getAdminClient()
                .auth.admin.deleteUser(authUserId)
                .catch(() => ({ error: new Error('Auth compensation failed') }));
            if (compensation.error) {
                throw new InternalServerErrorException('Parent provisioning could not be completed and requires Auth reconciliation.');
            }
            if (isUniqueConstraintError(error)) {
                throw new ConflictException('This parent or membership was provisioned concurrently.');
            }
            throw error;
        }
    }
    async update(tenant, membershipId, dto) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const existing = await tx.schoolMembership.findFirst({
                where: {
                    id: membershipId,
                    schoolId,
                    role: MembershipRole.PARENT,
                },
                select: {
                    id: true,
                    user: {
                        select: {
                            id: true,
                            emailEncrypted: true,
                            fullNameEncrypted: true,
                            phoneEncrypted: true,
                            isPlatformSuperAdmin: true,
                        },
                    },
                },
            });
            if (!existing) {
                throw new NotFoundException('Parent not found.');
            }
            if (existing.user.isPlatformSuperAdmin) {
                throw new ForbiddenException('This account cannot be modified.');
            }
            const currentUser = decryptUserFields(this.encryptionService, existing.user);
            const nextPhone = dto.phone === undefined ? currentUser.phone : dto.phone;
            const encryptedUpdate = buildUserEncryptionData(this.encryptionService, existing.user.id, {
                email: currentUser.email,
                fullName: dto.fullName,
                phone: nextPhone,
            });
            await tx.user.update({
                where: { id: existing.user.id },
                data: {
                    fullNameEncrypted: encryptedUpdate.fullNameEncrypted,
                    phoneEncrypted: encryptedUpdate.phoneEncrypted,
                },
            });
            await tx.auditLog.create({
                data: {
                    schoolId,
                    actorUserId: tenant.user.id,
                    action: 'PARENT_UPDATED',
                    entityType: 'SchoolMembership',
                    entityId: membershipId,
                    metadata: this.encryptionService.sanitizeAuditMetadata({
                        role: MembershipRole.PARENT,
                        hasPhone: Boolean(nextPhone),
                    }),
                },
            });
            const updated = await tx.schoolMembership.findFirstOrThrow({
                where: { id: membershipId, schoolId },
                select: PARENT_INCLUDE_SELECT,
            });
            return this.mapParentMembership(schoolId, updated);
        });
    }
    async updateStatus(tenant, membershipId, dto) {
        const schoolId = this.assertSchoolAdmin(tenant);
        if (dto.status !== MembershipStatus.ACTIVE &&
            dto.status !== MembershipStatus.SUSPENDED) {
            throw new BadRequestException('Parent status can only be set to ACTIVE or SUSPENDED.');
        }
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const existing = await tx.schoolMembership.findFirst({
                where: {
                    id: membershipId,
                    schoolId,
                    role: MembershipRole.PARENT,
                },
                select: {
                    id: true,
                    status: true,
                },
            });
            if (!existing) {
                throw new NotFoundException('Parent not found.');
            }
            await tx.schoolMembership.update({
                where: { id: existing.id },
                data: { status: dto.status },
            });
            await tx.auditLog.create({
                data: {
                    schoolId,
                    actorUserId: tenant.user.id,
                    action: dto.status === MembershipStatus.SUSPENDED
                        ? 'PARENT_DEACTIVATED'
                        : 'PARENT_REACTIVATED',
                    entityType: 'SchoolMembership',
                    entityId: existing.id,
                    metadata: this.encryptionService.sanitizeAuditMetadata({
                        previousStatus: existing.status,
                        nextStatus: dto.status,
                    }),
                },
            });
            const updated = await tx.schoolMembership.findFirstOrThrow({
                where: { id: existing.id, schoolId },
                select: PARENT_INCLUDE_SELECT,
            });
            return this.mapParentMembership(schoolId, updated);
        });
    }
    async linkStudent(tenant, membershipId, dto) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const [membership, student] = await Promise.all([
                tx.schoolMembership.findFirst({
                    where: {
                        id: membershipId,
                        schoolId,
                        role: MembershipRole.PARENT,
                    },
                    select: { id: true },
                }),
                tx.student.findFirst({
                    where: {
                        id: dto.studentId,
                        schoolId,
                    },
                    select: { id: true },
                }),
            ]);
            if (!membership) {
                throw new NotFoundException('Parent not found.');
            }
            if (!student) {
                throw new NotFoundException('Student not found in this school.');
            }
            const duplicate = await tx.parentStudent.findFirst({
                where: {
                    schoolId,
                    parentMembershipId: membershipId,
                    studentId: dto.studentId,
                },
                select: { id: true },
            });
            if (duplicate) {
                throw new ConflictException('This student is already linked to this parent.');
            }
            try {
                const created = await tx.parentStudent.create({
                    data: {
                        schoolId,
                        parentMembershipId: membershipId,
                        studentId: dto.studentId,
                        relationship: dto.relationship,
                        isPrimary: dto.isPrimary ?? false,
                    },
                    select: {
                        id: true,
                        studentId: true,
                        relationship: true,
                        isPrimary: true,
                        createdAt: true,
                        student: {
                            select: {
                                id: true,
                                admissionNoEncrypted: true,
                                firstNameEncrypted: true,
                                lastNameEncrypted: true,
                                status: true,
                                enrollments: {
                                    where: { status: EnrollmentStatus.ACTIVE },
                                    orderBy: [{ createdAt: 'desc' }],
                                    take: 1,
                                    select: {
                                        section: {
                                            select: {
                                                name: true,
                                                class: {
                                                    select: { name: true },
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                });
                await tx.auditLog.create({
                    data: {
                        schoolId,
                        actorUserId: tenant.user.id,
                        action: 'PARENT_STUDENT_LINKED',
                        entityType: 'ParentStudent',
                        entityId: created.id,
                        metadata: this.encryptionService.sanitizeAuditMetadata({
                            relationship: created.relationship,
                            isPrimary: created.isPrimary,
                        }),
                    },
                });
                return this.mapLinkedStudent(schoolId, created);
            }
            catch (error) {
                if (isUniqueConstraintError(error)) {
                    throw new ConflictException('This student is already linked to this parent.');
                }
                throw error;
            }
        });
    }
    async unlinkStudent(tenant, membershipId, linkId) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const existing = await tx.parentStudent.findFirst({
                where: {
                    id: linkId,
                    schoolId,
                    parentMembershipId: membershipId,
                },
                select: {
                    id: true,
                    relationship: true,
                },
            });
            if (!existing) {
                throw new NotFoundException('Parent-student link not found.');
            }
            await tx.parentStudent.delete({
                where: { id: existing.id },
            });
            await tx.auditLog.create({
                data: {
                    schoolId,
                    actorUserId: tenant.user.id,
                    action: 'PARENT_STUDENT_UNLINKED',
                    entityType: 'ParentStudent',
                    entityId: existing.id,
                    metadata: this.encryptionService.sanitizeAuditMetadata({
                        relationship: existing.relationship,
                    }),
                },
            });
            return { unlinked: true, linkId: existing.id };
        });
    }
};
ParentsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [TenantContextService,
        EncryptionService,
        SupabaseClientsService])
], ParentsService);
export { ParentsService };
//# sourceMappingURL=parents.service.js.map