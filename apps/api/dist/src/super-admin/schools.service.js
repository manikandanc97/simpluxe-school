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
import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException, } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import { MembershipRole, SchoolStatus, } from '../../generated/prisma/enums.js';
import { buildSchoolEncryptionData, decryptSchoolFields, decryptUserFields, } from '../crypto/encrypted-fields.helper.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
const DEFAULT_SCHOOL_TIMEZONE = 'Asia/Kolkata';
function isUniqueConstraintError(error) {
    return (error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002');
}
const SCHOOL_SELECT_WITH_ENCRYPTED = {
    id: true,
    nameEncrypted: true,
    codeEncrypted: true,
    cityEncrypted: true,
    emailEncrypted: true,
    phoneEncrypted: true,
    addressEncrypted: true,
    timezone: true,
    status: true,
    createdAt: true,
    updatedAt: true,
};
let SchoolsService = class SchoolsService {
    tenantContextService;
    encryptionService;
    constructor(tenantContextService, encryptionService) {
        this.tenantContextService = tenantContextService;
        this.encryptionService = encryptionService;
    }
    assertSuperAdmin(tenant) {
        if (!tenant.isSuperAdmin) {
            throw new ForbiddenException('Super Admin privileges required');
        }
    }
    async listSchools(tenant, query) {
        this.assertSuperAdmin(tenant);
        const search = query.search?.trim() ?? '';
        const status = query.status;
        const page = query.page ?? 1;
        const pageSize = query.pageSize ?? 5;
        const where = {};
        if (status) {
            where.status = status;
        }
        if (search.length > 0) {
            const codeHash = this.encryptionService.computeBlindIndex(search, {
                tenantId: 'platform',
                entity: 'school',
                field: 'code',
                normalization: 'code',
            });
            const nameHash = this.encryptionService.computeBlindIndex(search, {
                tenantId: 'platform',
                entity: 'school',
                field: 'name',
                normalization: 'text',
            });
            const cityHash = this.encryptionService.computeBlindIndex(search, {
                tenantId: 'platform',
                entity: 'school',
                field: 'city',
                normalization: 'text',
            });
            const emailHash = this.encryptionService.computeBlindIndex(search, {
                tenantId: 'platform',
                entity: 'school',
                field: 'email',
                normalization: 'email',
            });
            where.OR = [{ codeHash }, { nameHash }, { cityHash }, { emailHash }];
        }
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const [totalAll, activeAll, totalItems] = await Promise.all([
                tx.school.count(),
                tx.school.count({ where: { status: SchoolStatus.ACTIVE } }),
                tx.school.count({ where }),
            ]);
            const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
            const safePage = Math.min(page, totalPages);
            const skip = (safePage - 1) * pageSize;
            const rows = await tx.school.findMany({
                where,
                orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
                skip,
                take: pageSize,
                select: {
                    ...SCHOOL_SELECT_WITH_ENCRYPTED,
                    _count: {
                        select: {
                            students: true,
                        },
                    },
                },
            });
            return {
                items: rows.map((row) => {
                    const decrypted = decryptSchoolFields(this.encryptionService, row);
                    return {
                        id: row.id,
                        name: decrypted.name,
                        code: decrypted.code,
                        city: decrypted.city,
                        email: decrypted.email,
                        phone: decrypted.phone,
                        address: decrypted.address,
                        timezone: row.timezone,
                        status: row.status,
                        createdAt: row.createdAt,
                        updatedAt: row.updatedAt,
                        studentCount: row._count.students,
                    };
                }),
                pagination: {
                    page: safePage,
                    pageSize,
                    totalItems,
                    totalPages,
                },
                summary: {
                    total: totalAll,
                    active: activeAll,
                    inactive: Math.max(0, totalAll - activeAll),
                },
            };
        });
    }
    async getSchoolById(tenant, schoolId) {
        this.assertSuperAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const school = await tx.school.findUnique({
                where: { id: schoolId },
                select: {
                    ...SCHOOL_SELECT_WITH_ENCRYPTED,
                    academicYears: {
                        where: { isCurrent: true },
                        select: { name: true },
                        take: 1,
                    },
                    _count: {
                        select: {
                            students: true,
                            classes: true,
                            sections: true,
                        },
                    },
                    memberships: {
                        where: { role: MembershipRole.SCHOOL_ADMIN },
                        orderBy: { createdAt: 'asc' },
                        select: {
                            id: true,
                            status: true,
                            createdAt: true,
                            user: {
                                select: {
                                    id: true,
                                    fullNameEncrypted: true,
                                    emailEncrypted: true,
                                    phoneEncrypted: true,
                                },
                            },
                        },
                    },
                },
            });
            if (!school) {
                throw new NotFoundException('School not found');
            }
            const teacherCount = await tx.schoolMembership.count({
                where: {
                    schoolId: school.id,
                    role: MembershipRole.TEACHER,
                },
            });
            const decryptedSchool = decryptSchoolFields(this.encryptionService, school);
            return {
                id: school.id,
                name: decryptedSchool.name,
                code: decryptedSchool.code,
                city: decryptedSchool.city,
                email: decryptedSchool.email,
                phone: decryptedSchool.phone,
                address: decryptedSchool.address,
                timezone: school.timezone,
                status: school.status,
                createdAt: school.createdAt,
                updatedAt: school.updatedAt,
                currentAcademicYear: school.academicYears[0]?.name ?? null,
                metrics: {
                    students: school._count.students,
                    teachers: teacherCount,
                    classes: school._count.classes,
                    sections: school._count.sections,
                },
                administrators: school.memberships.map((m) => {
                    const decryptedUser = decryptUserFields(this.encryptionService, m.user);
                    return {
                        id: m.user.id,
                        membershipId: m.id,
                        fullName: decryptedUser.fullName,
                        email: decryptedUser.email,
                        phone: decryptedUser.phone,
                        membershipStatus: m.status,
                        assignedAt: m.createdAt,
                    };
                }),
            };
        });
    }
    async createSchool(tenant, dto) {
        this.assertSuperAdmin(tenant);
        const schoolId = randomUUID();
        const codeHash = this.encryptionService.computeBlindIndex(dto.code, {
            tenantId: 'platform',
            entity: 'school',
            field: 'code',
            normalization: 'code',
        });
        const encryptedData = buildSchoolEncryptionData(this.encryptionService, schoolId, {
            name: dto.name,
            code: dto.code,
            city: dto.city,
            email: dto.email ?? null,
            phone: dto.phone ?? null,
            address: dto.address ?? null,
        });
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const duplicate = await tx.school.findUnique({
                where: { codeHash },
                select: { id: true },
            });
            if (duplicate) {
                throw new ConflictException('A school with this code already exists.');
            }
            let created;
            try {
                created = await tx.school.create({
                    data: {
                        id: schoolId,
                        ...encryptedData,
                        timezone: DEFAULT_SCHOOL_TIMEZONE,
                        status: SchoolStatus.ACTIVE,
                    },
                    select: {
                        id: true,
                        timezone: true,
                        status: true,
                        createdAt: true,
                        updatedAt: true,
                    },
                });
            }
            catch (error) {
                if (isUniqueConstraintError(error)) {
                    throw new ConflictException('A school with this code already exists.');
                }
                throw error;
            }
            await tx.auditLog.create({
                data: {
                    schoolId: created.id,
                    actorUserId: tenant.user.id,
                    action: 'SCHOOL_CREATED',
                    entityType: 'School',
                    entityId: created.id,
                    metadata: this.encryptionService.sanitizeAuditMetadata({
                        timezone: created.timezone,
                        status: created.status,
                        encrypted: true,
                    }),
                },
            });
            return {
                id: created.id,
                name: dto.name,
                code: dto.code,
                city: dto.city,
                email: dto.email ?? null,
                phone: dto.phone ?? null,
                address: dto.address ?? null,
                timezone: created.timezone,
                status: created.status,
                createdAt: created.createdAt,
                updatedAt: created.updatedAt,
                studentCount: 0,
            };
        });
    }
    async updateSchool(tenant, schoolId, dto) {
        this.assertSuperAdmin(tenant);
        const hasUpdates = dto.name !== undefined ||
            dto.code !== undefined ||
            dto.city !== undefined ||
            dto.email !== undefined ||
            dto.phone !== undefined ||
            dto.address !== undefined;
        if (!hasUpdates) {
            throw new BadRequestException('No school fields provided for update.');
        }
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const existing = await tx.school.findUnique({
                where: { id: schoolId },
                select: SCHOOL_SELECT_WITH_ENCRYPTED,
            });
            if (!existing) {
                throw new NotFoundException('School not found');
            }
            const existingDecrypted = decryptSchoolFields(this.encryptionService, existing);
            if (dto.code !== undefined &&
                dto.code.toLowerCase() !== existingDecrypted.code.toLowerCase()) {
                const nextCodeHash = this.encryptionService.computeBlindIndex(dto.code, {
                    tenantId: 'platform',
                    entity: 'school',
                    field: 'code',
                    normalization: 'code',
                });
                const duplicate = await tx.school.findFirst({
                    where: {
                        id: { not: schoolId },
                        codeHash: nextCodeHash,
                    },
                    select: { id: true },
                });
                if (duplicate) {
                    throw new ConflictException('A school with this code already exists.');
                }
            }
            const updateData = buildSchoolEncryptionData(this.encryptionService, schoolId, {
                ...(dto.name !== undefined ? { name: dto.name } : {}),
                ...(dto.code !== undefined ? { code: dto.code } : {}),
                ...(dto.city !== undefined ? { city: dto.city } : {}),
                ...(dto.email !== undefined ? { email: dto.email } : {}),
                ...(dto.phone !== undefined ? { phone: dto.phone } : {}),
                ...(dto.address !== undefined ? { address: dto.address } : {}),
            });
            const changedFields = [];
            if (dto.name !== undefined)
                changedFields.push('name');
            if (dto.code !== undefined)
                changedFields.push('code');
            if (dto.city !== undefined)
                changedFields.push('city');
            if (dto.email !== undefined)
                changedFields.push('email');
            if (dto.phone !== undefined)
                changedFields.push('phone');
            if (dto.address !== undefined)
                changedFields.push('address');
            let updated;
            try {
                updated = await tx.school.update({
                    where: { id: schoolId },
                    data: updateData,
                    select: {
                        ...SCHOOL_SELECT_WITH_ENCRYPTED,
                        _count: {
                            select: {
                                students: true,
                            },
                        },
                    },
                });
            }
            catch (error) {
                if (isUniqueConstraintError(error)) {
                    throw new ConflictException('A school with this code already exists.');
                }
                throw error;
            }
            await tx.auditLog.create({
                data: {
                    schoolId: updated.id,
                    actorUserId: tenant.user.id,
                    action: 'SCHOOL_UPDATED',
                    entityType: 'School',
                    entityId: updated.id,
                    metadata: this.encryptionService.sanitizeAuditMetadata({
                        changedFields,
                        encrypted: true,
                    }),
                },
            });
            const updatedDecrypted = decryptSchoolFields(this.encryptionService, updated);
            return {
                id: updated.id,
                name: updatedDecrypted.name,
                code: updatedDecrypted.code,
                city: updatedDecrypted.city,
                email: updatedDecrypted.email,
                phone: updatedDecrypted.phone,
                address: updatedDecrypted.address,
                timezone: updated.timezone,
                status: updated.status,
                createdAt: updated.createdAt,
                updatedAt: updated.updatedAt,
                studentCount: updated._count.students,
            };
        });
    }
    async updateSchoolStatus(tenant, schoolId, dto) {
        this.assertSuperAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const existing = await tx.school.findUnique({
                where: { id: schoolId },
                select: {
                    ...SCHOOL_SELECT_WITH_ENCRYPTED,
                    _count: {
                        select: {
                            students: true,
                        },
                    },
                },
            });
            if (!existing) {
                throw new NotFoundException('School not found');
            }
            if (existing.status === dto.status) {
                const decrypted = decryptSchoolFields(this.encryptionService, existing);
                return {
                    id: existing.id,
                    name: decrypted.name,
                    code: decrypted.code,
                    city: decrypted.city,
                    email: decrypted.email,
                    phone: decrypted.phone,
                    address: decrypted.address,
                    timezone: existing.timezone,
                    status: existing.status,
                    createdAt: existing.createdAt,
                    updatedAt: existing.updatedAt,
                    studentCount: existing._count.students,
                };
            }
            const updated = await tx.school.update({
                where: { id: schoolId },
                data: { status: dto.status },
                select: {
                    ...SCHOOL_SELECT_WITH_ENCRYPTED,
                    _count: {
                        select: {
                            students: true,
                        },
                    },
                },
            });
            await tx.auditLog.create({
                data: {
                    schoolId: updated.id,
                    actorUserId: tenant.user.id,
                    action: 'SCHOOL_STATUS_UPDATED',
                    entityType: 'School',
                    entityId: updated.id,
                    metadata: {
                        previousStatus: existing.status,
                        newStatus: updated.status,
                    },
                },
            });
            const decrypted = decryptSchoolFields(this.encryptionService, updated);
            return {
                id: updated.id,
                name: decrypted.name,
                code: decrypted.code,
                city: decrypted.city,
                email: decrypted.email,
                phone: decrypted.phone,
                address: decrypted.address,
                timezone: updated.timezone,
                status: updated.status,
                createdAt: updated.createdAt,
                updatedAt: updated.updatedAt,
                studentCount: updated._count.students,
            };
        });
    }
    async archiveOrDeleteSchool(tenant, schoolId) {
        this.assertSuperAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const existing = await tx.school.findUnique({
                where: { id: schoolId },
                select: {
                    id: true,
                    nameEncrypted: true,
                    codeEncrypted: true,
                    cityEncrypted: true,
                    status: true,
                    _count: {
                        select: {
                            memberships: true,
                            academicYears: true,
                            classes: true,
                            sections: true,
                            students: true,
                            studentEnrollments: true,
                            parentStudents: true,
                            teacherSectionAssignments: true,
                            auditLogs: true,
                        },
                    },
                },
            });
            if (!existing) {
                throw new NotFoundException('School not found');
            }
            const decryptedExisting = decryptSchoolFields(this.encryptionService, existing);
            const counts = existing._count;
            const hasDependentRecords = counts.memberships > 0 ||
                counts.academicYears > 0 ||
                counts.classes > 0 ||
                counts.sections > 0 ||
                counts.students > 0 ||
                counts.studentEnrollments > 0 ||
                counts.parentStudents > 0 ||
                counts.teacherSectionAssignments > 0 ||
                counts.auditLogs > 0;
            if (hasDependentRecords) {
                if (existing.status !== SchoolStatus.ARCHIVED) {
                    const archived = await tx.school.update({
                        where: { id: schoolId },
                        data: { status: SchoolStatus.ARCHIVED },
                        select: {
                            id: true,
                            status: true,
                        },
                    });
                    await tx.auditLog.create({
                        data: {
                            schoolId: archived.id,
                            actorUserId: tenant.user.id,
                            action: 'SCHOOL_ARCHIVED',
                            entityType: 'School',
                            entityId: archived.id,
                            metadata: {
                                previousStatus: existing.status,
                                reason: 'SAFE_ARCHIVAL_DEPENDENT_RECORDS',
                                dependentCounts: counts,
                            },
                        },
                    });
                    return {
                        action: 'ARCHIVED',
                        school: {
                            id: archived.id,
                            name: decryptedExisting.name,
                            code: decryptedExisting.code,
                            status: archived.status,
                        },
                    };
                }
                return {
                    action: 'ARCHIVED',
                    school: {
                        id: existing.id,
                        name: decryptedExisting.name,
                        code: decryptedExisting.code,
                        status: existing.status,
                    },
                };
            }
            await tx.school.delete({
                where: { id: schoolId },
            });
            await tx.auditLog.create({
                data: {
                    schoolId: null,
                    actorUserId: tenant.user.id,
                    action: 'SCHOOL_DELETED',
                    entityType: 'School',
                    entityId: existing.id,
                    metadata: {
                        previousStatus: existing.status,
                    },
                },
            });
            return {
                action: 'DELETED',
                school: {
                    id: existing.id,
                    name: decryptedExisting.name,
                    code: decryptedExisting.code,
                    status: existing.status,
                },
            };
        });
    }
};
SchoolsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [TenantContextService,
        EncryptionService])
], SchoolsService);
export { SchoolsService };
//# sourceMappingURL=schools.service.js.map