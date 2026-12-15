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
import { ConflictException, ForbiddenException, Injectable, InternalServerErrorException, NotFoundException, } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import { MembershipRole, MembershipStatus, UserStatus, } from '../../generated/prisma/enums.js';
import { SupabaseClientsService } from '../auth/supabase-clients.service.js';
import { buildUserEncryptionData, computeTeacherEmployeeIdHash, decryptTeacherEmployeeId, decryptUserFields, encryptTeacherEmployeeId, } from '../crypto/encrypted-fields.helper.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import { TeacherStatusFilter, } from './dto/teachers.dto.js';
function isUniqueConstraintError(error) {
    return (error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002');
}
let TeachersService = class TeachersService {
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
    async assertUniqueEmployeeId(tx, schoolId, employeeId, excludeMembershipId) {
        const employeeIdHash = computeTeacherEmployeeIdHash(this.encryptionService, schoolId, employeeId);
        const existing = await tx.schoolMembership.findFirst({
            where: {
                schoolId,
                employeeIdHash,
                ...(excludeMembershipId ? { id: { not: excludeMembershipId } } : {}),
            },
            select: { id: true },
        });
        if (existing) {
            throw new ConflictException('A teacher with this Employee ID already exists in this school.');
        }
    }
    async resolveAcademicYears(tx, schoolId, requestedAcademicYearId) {
        const academicYears = await tx.academicYear.findMany({
            where: { schoolId },
            orderBy: [{ isCurrent: 'desc' }, { startDate: 'desc' }, { name: 'asc' }],
            select: {
                id: true,
                name: true,
                isCurrent: true,
            },
        });
        let selectedAcademicYearId = null;
        if (requestedAcademicYearId) {
            const matched = academicYears.find((year) => year.id === requestedAcademicYearId);
            if (!matched) {
                throw new NotFoundException('Academic year not found.');
            }
            selectedAcademicYearId = matched.id;
        }
        else if (academicYears.length > 0) {
            selectedAcademicYearId =
                academicYears.find((year) => year.isCurrent)?.id ?? academicYears[0].id;
        }
        return { academicYears, selectedAcademicYearId };
    }
    mapAssignment(row) {
        return {
            id: row.id,
            sectionId: row.sectionId,
            sectionName: row.section.name,
            classId: row.section.class.id,
            className: row.section.class.name,
            academicYearId: row.section.academicYearId,
            subjectName: row.subjectName,
            isClassTeacher: row.isClassTeacher,
            createdAt: row.createdAt,
        };
    }
    async list(tenant, query) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const { academicYears, selectedAcademicYearId } = await this.resolveAcademicYears(tx, schoolId, query.academicYearId);
            const memberships = await tx.schoolMembership.findMany({
                where: {
                    schoolId,
                    role: MembershipRole.TEACHER,
                },
                orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
                select: {
                    id: true,
                    status: true,
                    employeeIdEncrypted: true,
                    employeeIdHash: true,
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
                    teacherAssignments: {
                        where: {
                            schoolId,
                            section: {
                                academicYearId: selectedAcademicYearId ??
                                    '00000000-0000-0000-0000-000000000000',
                            },
                        },
                        orderBy: [{ createdAt: 'asc' }],
                        select: {
                            id: true,
                            sectionId: true,
                            subjectName: true,
                            isClassTeacher: true,
                            createdAt: true,
                            section: {
                                select: {
                                    id: true,
                                    name: true,
                                    academicYearId: true,
                                    class: {
                                        select: {
                                            id: true,
                                            name: true,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            });
            const allTeachers = memberships.map((membership) => {
                const user = decryptUserFields(this.encryptionService, membership.user);
                const employeeId = decryptTeacherEmployeeId(this.encryptionService, schoolId, membership.id, membership.employeeIdEncrypted);
                const rawAssignments = Array.isArray(membership.teacherAssignments)
                    ? membership.teacherAssignments
                    : [];
                return {
                    id: membership.user.id,
                    membershipId: membership.id,
                    fullName: user.fullName,
                    employeeId,
                    email: user.email,
                    phone: user.phone,
                    membershipStatus: membership.status,
                    createdAt: membership.createdAt,
                    updatedAt: membership.updatedAt,
                    assignments: rawAssignments.map((assignment) => this.mapAssignment(assignment)),
                    _employeeIdHash: membership.employeeIdHash ?? null,
                };
            });
            const activeTeachersCount = allTeachers.filter((teacher) => teacher.membershipStatus === MembershipStatus.ACTIVE).length;
            const summary = {
                totalTeachers: allTeachers.length,
                activeTeachers: activeTeachersCount,
                inactiveTeachers: allTeachers.length - activeTeachersCount,
                suspendedTeachers: allTeachers.filter((teacher) => teacher.membershipStatus === MembershipStatus.SUSPENDED).length,
                invitedTeachers: allTeachers.filter((teacher) => teacher.membershipStatus === MembershipStatus.INVITED).length,
                assignedTeachersInYear: allTeachers.filter((teacher) => teacher.assignments.length > 0).length,
            };
            const statusFilter = query.status ?? TeacherStatusFilter.ALL;
            const searchRaw = query.search?.trim() ?? '';
            const searchTerm = searchRaw.toLowerCase();
            const searchEmployeeIdHash = searchRaw
                ? computeTeacherEmployeeIdHash(this.encryptionService, schoolId, searchRaw)
                : null;
            const filtered = allTeachers.filter((teacher) => {
                if (statusFilter !== TeacherStatusFilter.ALL &&
                    teacher.membershipStatus !== statusFilter) {
                    return false;
                }
                if (!searchTerm)
                    return true;
                if (searchEmployeeIdHash &&
                    teacher._employeeIdHash === searchEmployeeIdHash) {
                    return true;
                }
                return (teacher.fullName.toLowerCase().includes(searchTerm) ||
                    (teacher.employeeId?.toLowerCase().includes(searchTerm) ?? false) ||
                    teacher.email.toLowerCase().includes(searchTerm) ||
                    (teacher.phone?.toLowerCase().includes(searchTerm) ?? false) ||
                    teacher.assignments.some((a) => a.className.toLowerCase().includes(searchTerm) ||
                        a.sectionName.toLowerCase().includes(searchTerm) ||
                        (a.subjectName?.toLowerCase().includes(searchTerm) ?? false)));
            });
            const pageSize = query.pageSize ?? 10;
            const totalItems = filtered.length;
            const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
            const page = Math.min(query.page ?? 1, totalPages);
            const startIndex = (page - 1) * pageSize;
            const items = filtered
                .slice(startIndex, startIndex + pageSize)
                .map(({ _employeeIdHash: _hash, ...item }) => item);
            return {
                academicYears,
                selectedAcademicYearId,
                summary,
                pagination: {
                    page,
                    pageSize,
                    totalItems,
                    totalPages,
                },
                items,
            };
        });
    }
    async findOne(tenant, membershipId, academicYearId) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const { selectedAcademicYearId } = await this.resolveAcademicYears(tx, schoolId, academicYearId);
            const membership = await tx.schoolMembership.findFirst({
                where: {
                    id: membershipId,
                    schoolId,
                    role: MembershipRole.TEACHER,
                },
                select: {
                    id: true,
                    status: true,
                    employeeIdEncrypted: true,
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
                    teacherAssignments: {
                        where: {
                            schoolId,
                            section: {
                                academicYearId: selectedAcademicYearId ??
                                    '00000000-0000-0000-0000-000000000000',
                            },
                        },
                        orderBy: [{ createdAt: 'asc' }],
                        select: {
                            id: true,
                            sectionId: true,
                            subjectName: true,
                            isClassTeacher: true,
                            createdAt: true,
                            section: {
                                select: {
                                    id: true,
                                    name: true,
                                    academicYearId: true,
                                    class: {
                                        select: {
                                            id: true,
                                            name: true,
                                        },
                                    },
                                },
                            },
                        },
                    },
                },
            });
            if (!membership) {
                throw new NotFoundException('Teacher not found.');
            }
            const user = decryptUserFields(this.encryptionService, membership.user);
            const employeeId = decryptTeacherEmployeeId(this.encryptionService, schoolId, membership.id, membership.employeeIdEncrypted);
            const rawAssignments = Array.isArray(membership.teacherAssignments)
                ? membership.teacherAssignments
                : [];
            return {
                id: membership.user.id,
                membershipId: membership.id,
                fullName: user.fullName,
                employeeId,
                email: user.email,
                phone: user.phone,
                membershipStatus: membership.status,
                createdAt: membership.createdAt,
                updatedAt: membership.updatedAt,
                assignments: rawAssignments.map((assignment) => this.mapAssignment(assignment)),
            };
        });
    }
    async create(tenant, dto) {
        const schoolId = this.assertSchoolAdmin(tenant);
        const email = dto.email.trim().toLowerCase();
        const emailHash = this.emailHash(email);
        const employeeId = dto.employeeId.trim();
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
                            where: { schoolId, role: MembershipRole.TEACHER },
                            select: { id: true },
                            take: 1,
                        },
                    },
                }),
            ]);
            if (school) {
                await this.assertUniqueEmployeeId(tx, schoolId, employeeId);
            }
            return { school, user };
        });
        if (!preflight.school) {
            throw new NotFoundException('School not found.');
        }
        if (preflight.user?.memberships.length) {
            throw new ConflictException('This user already has a Teacher membership for this school.');
        }
        if (preflight.user) {
            if (preflight.user.status !== UserStatus.ACTIVE ||
                preflight.user.isPlatformSuperAdmin) {
                throw new ForbiddenException('This account is not eligible for Teacher assignment.');
            }
            const existingUser = decryptUserFields(this.encryptionService, preflight.user);
            try {
                return await this.tenantContextService.runInContext(tenant, async (tx) => {
                    await this.assertUniqueEmployeeId(tx, schoolId, employeeId);
                    const membershipId = randomUUID();
                    const employeeEnc = encryptTeacherEmployeeId(this.encryptionService, schoolId, membershipId, employeeId);
                    const membership = await tx.schoolMembership.create({
                        data: {
                            id: membershipId,
                            schoolId,
                            userId: preflight.user.id,
                            role: MembershipRole.TEACHER,
                            status: MembershipStatus.ACTIVE,
                            employeeIdEncrypted: employeeEnc.employeeIdEncrypted,
                            employeeIdHash: employeeEnc.employeeIdHash,
                            invitedBy: tenant.user.id,
                        },
                    });
                    await tx.auditLog.create({
                        data: {
                            schoolId,
                            actorUserId: tenant.user.id,
                            action: 'TEACHER_ASSIGNED',
                            entityType: 'SchoolMembership',
                            entityId: membership.id,
                            metadata: this.encryptionService.sanitizeAuditMetadata({
                                role: MembershipRole.TEACHER,
                                status: MembershipStatus.ACTIVE,
                                provisioning: 'EXISTING_USER',
                            }),
                        },
                    });
                    return {
                        id: preflight.user.id,
                        membershipId: membership.id,
                        fullName: existingUser.fullName,
                        employeeId,
                        email: existingUser.email,
                        phone: existingUser.phone,
                        membershipStatus: membership.status,
                        createdAt: membership.createdAt,
                        updatedAt: membership.updatedAt,
                        assignments: [],
                        provisioning: 'EXISTING_USER',
                    };
                });
            }
            catch (error) {
                if (isUniqueConstraintError(error)) {
                    throw new ConflictException('This user or Employee ID already exists for this school.');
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
                simpluxe_role: MembershipRole.TEACHER,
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
                await this.assertUniqueEmployeeId(tx, schoolId, employeeId);
                const membershipId = randomUUID();
                const employeeEnc = encryptTeacherEmployeeId(this.encryptionService, schoolId, membershipId, employeeId);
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
                        id: membershipId,
                        schoolId,
                        userId: user.id,
                        role: MembershipRole.TEACHER,
                        status: MembershipStatus.ACTIVE,
                        employeeIdEncrypted: employeeEnc.employeeIdEncrypted,
                        employeeIdHash: employeeEnc.employeeIdHash,
                        invitedBy: tenant.user.id,
                    },
                });
                await tx.auditLog.create({
                    data: {
                        schoolId,
                        actorUserId: tenant.user.id,
                        action: 'TEACHER_PROVISIONED',
                        entityType: 'SchoolMembership',
                        entityId: membership.id,
                        metadata: this.encryptionService.sanitizeAuditMetadata({
                            role: MembershipRole.TEACHER,
                            status: MembershipStatus.ACTIVE,
                            provisioning: 'PROVISIONED',
                            encrypted: true,
                        }),
                    },
                });
                return {
                    id: user.id,
                    membershipId: membership.id,
                    fullName: dto.fullName,
                    employeeId,
                    email,
                    phone: dto.phone ?? null,
                    membershipStatus: membership.status,
                    createdAt: membership.createdAt,
                    updatedAt: membership.updatedAt,
                    assignments: [],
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
                throw new InternalServerErrorException('Teacher provisioning could not be completed and requires Auth reconciliation.');
            }
            const compensation = await this.supabaseClients
                .getAdminClient()
                .auth.admin.deleteUser(authUserId)
                .catch(() => ({ error: new Error('Auth compensation failed') }));
            if (compensation.error) {
                throw new InternalServerErrorException('Teacher provisioning could not be completed and requires Auth reconciliation.');
            }
            if (isUniqueConstraintError(error)) {
                throw new ConflictException('This teacher or membership was provisioned concurrently.');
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
                    role: MembershipRole.TEACHER,
                },
                select: {
                    id: true,
                    status: true,
                    employeeIdEncrypted: true,
                    createdAt: true,
                    updatedAt: true,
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
                throw new NotFoundException('Teacher not found.');
            }
            if (existing.user.isPlatformSuperAdmin) {
                throw new ForbiddenException('This account cannot be modified.');
            }
            const currentUser = decryptUserFields(this.encryptionService, existing.user);
            const currentEmployeeId = decryptTeacherEmployeeId(this.encryptionService, schoolId, existing.id, existing.employeeIdEncrypted);
            const nextPhone = dto.phone === undefined ? currentUser.phone : dto.phone;
            const encryptedUpdate = buildUserEncryptionData(this.encryptionService, existing.user.id, {
                email: currentUser.email,
                fullName: dto.fullName,
                phone: nextPhone,
            });
            let nextEmployeeId = currentEmployeeId;
            if (dto.employeeId !== undefined) {
                const trimmedEmployeeId = dto.employeeId.trim();
                await this.assertUniqueEmployeeId(tx, schoolId, trimmedEmployeeId, existing.id);
                const employeeEnc = encryptTeacherEmployeeId(this.encryptionService, schoolId, existing.id, trimmedEmployeeId);
                try {
                    await tx.schoolMembership.update({
                        where: { id: existing.id },
                        data: {
                            employeeIdEncrypted: employeeEnc.employeeIdEncrypted,
                            employeeIdHash: employeeEnc.employeeIdHash,
                        },
                    });
                }
                catch (error) {
                    if (isUniqueConstraintError(error)) {
                        throw new ConflictException('A teacher with this Employee ID already exists in this school.');
                    }
                    throw error;
                }
                nextEmployeeId = trimmedEmployeeId;
            }
            await tx.user.update({
                where: { id: existing.user.id },
                data: encryptedUpdate,
            });
            await tx.auditLog.create({
                data: {
                    schoolId,
                    actorUserId: tenant.user.id,
                    action: 'TEACHER_UPDATED',
                    entityType: 'SchoolMembership',
                    entityId: existing.id,
                    metadata: this.encryptionService.sanitizeAuditMetadata({
                        role: MembershipRole.TEACHER,
                        updatedFields: [
                            'fullName',
                            ...(dto.employeeId !== undefined ? ['employeeId'] : []),
                            ...(dto.phone !== undefined ? ['phone'] : []),
                        ],
                    }),
                },
            });
            return {
                id: existing.user.id,
                membershipId: existing.id,
                fullName: dto.fullName,
                employeeId: nextEmployeeId,
                email: currentUser.email,
                phone: nextPhone,
                membershipStatus: existing.status,
                createdAt: existing.createdAt,
                updatedAt: new Date(),
                assignments: [],
            };
        });
    }
    async updateStatus(tenant, membershipId, dto) {
        const schoolId = this.assertSchoolAdmin(tenant);
        if (dto.status !== MembershipStatus.ACTIVE &&
            dto.status !== MembershipStatus.SUSPENDED) {
            throw new ForbiddenException('Unsupported membership status transition.');
        }
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const existing = await tx.schoolMembership.findFirst({
                where: {
                    id: membershipId,
                    schoolId,
                    role: MembershipRole.TEACHER,
                },
                select: {
                    id: true,
                    status: true,
                    employeeIdEncrypted: true,
                    createdAt: true,
                    updatedAt: true,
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
            if (!existing) {
                throw new NotFoundException('Teacher not found.');
            }
            if (existing.user.status !== UserStatus.ACTIVE ||
                existing.user.isPlatformSuperAdmin) {
                throw new ForbiddenException('This account is not eligible for status updates.');
            }
            const membership = existing.status === dto.status
                ? existing
                : await tx.schoolMembership.update({
                    where: { id: existing.id },
                    data: { status: dto.status },
                    select: {
                        id: true,
                        status: true,
                        createdAt: true,
                        updatedAt: true,
                    },
                });
            if (existing.status !== dto.status) {
                await tx.auditLog.create({
                    data: {
                        schoolId,
                        actorUserId: tenant.user.id,
                        action: dto.status === MembershipStatus.ACTIVE
                            ? 'TEACHER_REACTIVATED'
                            : 'TEACHER_SUSPENDED',
                        entityType: 'SchoolMembership',
                        entityId: membership.id,
                        metadata: this.encryptionService.sanitizeAuditMetadata({
                            role: MembershipRole.TEACHER,
                            previousStatus: existing.status,
                            status: membership.status,
                        }),
                    },
                });
            }
            const user = decryptUserFields(this.encryptionService, existing.user);
            const employeeId = decryptTeacherEmployeeId(this.encryptionService, schoolId, membership.id, existing.employeeIdEncrypted);
            return {
                id: existing.user.id,
                membershipId: membership.id,
                fullName: user.fullName,
                employeeId,
                email: user.email,
                phone: user.phone,
                membershipStatus: membership.status,
                createdAt: membership.createdAt,
                updatedAt: membership.updatedAt,
                assignments: [],
            };
        });
    }
    async createAssignment(tenant, membershipId, dto) {
        const schoolId = this.assertSchoolAdmin(tenant);
        const subjectName = dto.subjectName?.trim() || null;
        const isClassTeacher = dto.isClassTeacher ?? false;
        try {
            return await this.tenantContextService.runInContext(tenant, async (tx) => {
                const [membership, section] = await Promise.all([
                    tx.schoolMembership.findFirst({
                        where: {
                            id: membershipId,
                            schoolId,
                            role: MembershipRole.TEACHER,
                        },
                        select: { id: true, status: true },
                    }),
                    tx.section.findFirst({
                        where: {
                            id: dto.sectionId,
                            schoolId,
                        },
                        select: {
                            id: true,
                            name: true,
                            academicYearId: true,
                            class: {
                                select: {
                                    id: true,
                                    name: true,
                                },
                            },
                        },
                    }),
                ]);
                if (!membership) {
                    throw new NotFoundException('Teacher not found.');
                }
                if (membership.status === MembershipStatus.SUSPENDED) {
                    throw new ConflictException('Suspended teachers cannot receive new section assignments.');
                }
                if (!section) {
                    throw new NotFoundException('Section not found for this school.');
                }
                const duplicate = await tx.teacherSectionAssignment.findFirst({
                    where: {
                        schoolId,
                        teacherMembershipId: membership.id,
                        sectionId: section.id,
                        subjectName,
                    },
                    select: { id: true },
                });
                if (duplicate) {
                    throw new ConflictException('This teacher is already assigned to this section and subject.');
                }
                const created = await tx.teacherSectionAssignment.create({
                    data: {
                        schoolId,
                        teacherMembershipId: membership.id,
                        sectionId: section.id,
                        subjectName,
                        isClassTeacher,
                    },
                    select: {
                        id: true,
                        sectionId: true,
                        subjectName: true,
                        isClassTeacher: true,
                        createdAt: true,
                    },
                });
                await tx.auditLog.create({
                    data: {
                        schoolId,
                        actorUserId: tenant.user.id,
                        action: 'TEACHER_SECTION_ASSIGNED',
                        entityType: 'TeacherSectionAssignment',
                        entityId: created.id,
                        metadata: this.encryptionService.sanitizeAuditMetadata({
                            teacherMembershipId: membership.id,
                            sectionId: section.id,
                            academicYearId: section.academicYearId,
                            isClassTeacher,
                            hasSubject: subjectName !== null,
                        }),
                    },
                });
                return {
                    id: created.id,
                    sectionId: created.sectionId,
                    sectionName: section.name,
                    classId: section.class.id,
                    className: section.class.name,
                    academicYearId: section.academicYearId,
                    subjectName: created.subjectName,
                    isClassTeacher: created.isClassTeacher,
                    createdAt: created.createdAt,
                };
            });
        }
        catch (error) {
            if (isUniqueConstraintError(error)) {
                throw new ConflictException('This teacher is already assigned to this section and subject.');
            }
            throw error;
        }
    }
    async updateAssignment(tenant, membershipId, assignmentId, dto) {
        const schoolId = this.assertSchoolAdmin(tenant);
        try {
            return await this.tenantContextService.runInContext(tenant, async (tx) => {
                const existing = await tx.teacherSectionAssignment.findFirst({
                    where: {
                        id: assignmentId,
                        schoolId,
                        teacherMembershipId: membershipId,
                    },
                    select: {
                        id: true,
                        sectionId: true,
                        subjectName: true,
                        isClassTeacher: true,
                        createdAt: true,
                        section: {
                            select: {
                                id: true,
                                name: true,
                                academicYearId: true,
                                class: {
                                    select: {
                                        id: true,
                                        name: true,
                                    },
                                },
                            },
                        },
                    },
                });
                if (!existing) {
                    throw new NotFoundException('Teacher assignment not found.');
                }
                const nextSubjectName = dto.subjectName === undefined
                    ? existing.subjectName
                    : dto.subjectName?.trim() || null;
                const nextIsClassTeacher = dto.isClassTeacher === undefined
                    ? existing.isClassTeacher
                    : dto.isClassTeacher;
                if (nextSubjectName !== existing.subjectName) {
                    const duplicate = await tx.teacherSectionAssignment.findFirst({
                        where: {
                            schoolId,
                            teacherMembershipId: membershipId,
                            sectionId: existing.sectionId,
                            subjectName: nextSubjectName,
                            NOT: { id: existing.id },
                        },
                        select: { id: true },
                    });
                    if (duplicate) {
                        throw new ConflictException('This teacher is already assigned to this section and subject.');
                    }
                }
                const updated = await tx.teacherSectionAssignment.update({
                    where: { id: existing.id },
                    data: {
                        subjectName: nextSubjectName,
                        isClassTeacher: nextIsClassTeacher,
                    },
                    select: {
                        id: true,
                        sectionId: true,
                        subjectName: true,
                        isClassTeacher: true,
                        createdAt: true,
                    },
                });
                await tx.auditLog.create({
                    data: {
                        schoolId,
                        actorUserId: tenant.user.id,
                        action: 'TEACHER_SECTION_ASSIGNMENT_UPDATED',
                        entityType: 'TeacherSectionAssignment',
                        entityId: updated.id,
                        metadata: this.encryptionService.sanitizeAuditMetadata({
                            teacherMembershipId: membershipId,
                            sectionId: existing.sectionId,
                            isClassTeacher: nextIsClassTeacher,
                        }),
                    },
                });
                return {
                    id: updated.id,
                    sectionId: updated.sectionId,
                    sectionName: existing.section.name,
                    classId: existing.section.class.id,
                    className: existing.section.class.name,
                    academicYearId: existing.section.academicYearId,
                    subjectName: updated.subjectName,
                    isClassTeacher: updated.isClassTeacher,
                    createdAt: updated.createdAt,
                };
            });
        }
        catch (error) {
            if (isUniqueConstraintError(error)) {
                throw new ConflictException('This teacher is already assigned to this section and subject.');
            }
            throw error;
        }
    }
    async deleteAssignment(tenant, membershipId, assignmentId) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const existing = await tx.teacherSectionAssignment.findFirst({
                where: {
                    id: assignmentId,
                    schoolId,
                    teacherMembershipId: membershipId,
                },
                select: {
                    id: true,
                    sectionId: true,
                },
            });
            if (!existing) {
                throw new NotFoundException('Teacher assignment not found.');
            }
            await tx.teacherSectionAssignment.delete({
                where: { id: existing.id },
            });
            await tx.auditLog.create({
                data: {
                    schoolId,
                    actorUserId: tenant.user.id,
                    action: 'TEACHER_SECTION_UNASSIGNED',
                    entityType: 'TeacherSectionAssignment',
                    entityId: existing.id,
                    metadata: this.encryptionService.sanitizeAuditMetadata({
                        teacherMembershipId: membershipId,
                        sectionId: existing.sectionId,
                    }),
                },
            });
            return { deleted: true, id: existing.id };
        });
    }
};
TeachersService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [TenantContextService,
        EncryptionService,
        SupabaseClientsService])
], TeachersService);
export { TeachersService };
//# sourceMappingURL=teachers.service.js.map