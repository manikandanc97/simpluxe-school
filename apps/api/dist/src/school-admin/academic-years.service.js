var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException, } from '@nestjs/common';
import { MembershipRole } from '../../generated/prisma/enums.js';
import { PrismaService } from '../database/prisma.service.js';
let AcademicYearsService = class AcademicYearsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async list(tenant) {
        return this.withTenant(tenant, async (tx, schoolId) => {
            const items = await tx.academicYear.findMany({
                where: { schoolId },
                orderBy: [{ startDate: 'desc' }, { name: 'asc' }],
                select: {
                    id: true,
                    name: true,
                    startDate: true,
                    endDate: true,
                    isCurrent: true,
                    createdAt: true,
                    updatedAt: true,
                },
            });
            return {
                summary: {
                    total: items.length,
                    current: items.find((item) => item.isCurrent)?.name ?? null,
                },
                items: items.map((item) => this.toResponse(item)),
            };
        });
    }
    async create(tenant, dto) {
        return this.withTenant(tenant, async (tx, schoolId) => {
            const dates = this.parseAndValidateDates(dto.startDate, dto.endDate);
            await this.validateUniqueAndNonOverlapping(tx, schoolId, dto.name, dates.startDate, dates.endDate);
            if (dto.isCurrent) {
                await tx.academicYear.updateMany({
                    where: { schoolId, isCurrent: true },
                    data: { isCurrent: false },
                });
            }
            const created = await tx.academicYear.create({
                data: {
                    schoolId,
                    name: dto.name,
                    ...dates,
                    isCurrent: dto.isCurrent ?? false,
                },
                select: {
                    id: true,
                    name: true,
                    startDate: true,
                    endDate: true,
                    isCurrent: true,
                    createdAt: true,
                    updatedAt: true,
                },
            });
            await this.audit(tx, tenant, schoolId, 'ACADEMIC_YEAR_CREATED', created.id, {
                name: created.name,
                isCurrent: created.isCurrent,
            });
            return this.toResponse(created);
        });
    }
    async update(tenant, academicYearId, dto) {
        return this.withTenant(tenant, async (tx, schoolId) => {
            const existing = await this.requireAcademicYear(tx, schoolId, academicYearId);
            const name = dto.name ?? existing.name;
            const dates = this.parseAndValidateDates(dto.startDate ?? this.toDateOnly(existing.startDate), dto.endDate ?? this.toDateOnly(existing.endDate));
            await this.validateUniqueAndNonOverlapping(tx, schoolId, name, dates.startDate, dates.endDate, academicYearId);
            const updated = await tx.academicYear.update({
                where: { schoolId_id: { schoolId, id: academicYearId } },
                data: { name, ...dates },
                select: {
                    id: true,
                    name: true,
                    startDate: true,
                    endDate: true,
                    isCurrent: true,
                    createdAt: true,
                    updatedAt: true,
                },
            });
            await this.audit(tx, tenant, schoolId, 'ACADEMIC_YEAR_UPDATED', updated.id, {
                name: updated.name,
            });
            return this.toResponse(updated);
        });
    }
    async setCurrent(tenant, academicYearId) {
        return this.withTenant(tenant, async (tx, schoolId) => {
            const existing = await this.requireAcademicYear(tx, schoolId, academicYearId);
            if (!existing.isCurrent) {
                await tx.academicYear.updateMany({
                    where: { schoolId, isCurrent: true },
                    data: { isCurrent: false },
                });
                await tx.academicYear.update({
                    where: { schoolId_id: { schoolId, id: academicYearId } },
                    data: { isCurrent: true },
                });
                await this.audit(tx, tenant, schoolId, 'ACADEMIC_YEAR_SET_CURRENT', academicYearId, { name: existing.name });
            }
            return {
                ...this.toResponse(existing),
                isCurrent: true,
                status: 'CURRENT',
            };
        });
    }
    async delete(tenant, academicYearId) {
        return this.withTenant(tenant, async (tx, schoolId) => {
            const existing = await this.requireAcademicYear(tx, schoolId, academicYearId);
            const [sectionCount, enrollmentCount] = await Promise.all([
                tx.section.count({ where: { schoolId, academicYearId } }),
                tx.studentEnrollment.count({ where: { schoolId, academicYearId } }),
            ]);
            if (sectionCount > 0 || enrollmentCount > 0) {
                throw new ConflictException('This academic year cannot be deleted because classes or student enrollments reference it.');
            }
            await tx.academicYear.delete({
                where: { schoolId_id: { schoolId, id: academicYearId } },
            });
            await this.audit(tx, tenant, schoolId, 'ACADEMIC_YEAR_DELETED', academicYearId, {
                name: existing.name,
                wasCurrent: existing.isCurrent,
            });
            return { deleted: true, id: academicYearId };
        });
    }
    withTenant(tenant, fn) {
        if (!tenant.activeRoles.includes(MembershipRole.SCHOOL_ADMIN)) {
            throw new ForbiddenException('School Admin privileges are required.');
        }
        const schoolId = tenant.activeSchoolId;
        if (!schoolId) {
            throw new BadRequestException('An active school is required.');
        }
        return this.prisma.runInTenantTransaction({ userId: tenant.user.id, schoolId, isSuperAdmin: false }, (tx) => fn(tx, schoolId));
    }
    async requireAcademicYear(tx, schoolId, id) {
        const record = await tx.academicYear.findFirst({
            where: { id, schoolId },
            select: {
                id: true,
                name: true,
                startDate: true,
                endDate: true,
                isCurrent: true,
                createdAt: true,
                updatedAt: true,
            },
        });
        if (!record) {
            throw new NotFoundException('Academic year not found.');
        }
        return record;
    }
    async validateUniqueAndNonOverlapping(tx, schoolId, name, startDate, endDate, excludeId) {
        const idFilter = excludeId ? { not: excludeId } : undefined;
        const [duplicate, overlap] = await Promise.all([
            tx.academicYear.findFirst({
                where: {
                    schoolId,
                    id: idFilter,
                    name: { equals: name, mode: 'insensitive' },
                },
                select: { id: true },
            }),
            tx.academicYear.findFirst({
                where: {
                    schoolId,
                    id: idFilter,
                    startDate: { lte: endDate },
                    endDate: { gte: startDate },
                },
                select: { id: true, name: true },
            }),
        ]);
        if (duplicate) {
            throw new ConflictException('An academic year with this name already exists.');
        }
        if (overlap) {
            throw new ConflictException(`The selected dates overlap with academic year ${overlap.name}.`);
        }
    }
    parseAndValidateDates(start, end) {
        const startDate = this.parseDate(start, 'start');
        const endDate = this.parseDate(end, 'end');
        if (endDate <= startDate) {
            throw new BadRequestException('End date must be after the start date.');
        }
        return { startDate, endDate };
    }
    parseDate(value, label) {
        const date = new Date(`${value}T00:00:00.000Z`);
        if (Number.isNaN(date.getTime()) || this.toDateOnly(date) !== value) {
            throw new BadRequestException(`The ${label} date is invalid.`);
        }
        return date;
    }
    toDateOnly(value) {
        return value.toISOString().slice(0, 10);
    }
    toResponse(item) {
        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);
        const status = item.isCurrent
            ? 'CURRENT'
            : item.endDate < today
                ? 'COMPLETED'
                : item.startDate > today
                    ? 'UPCOMING'
                    : 'ACTIVE';
        return {
            ...item,
            startDate: this.toDateOnly(item.startDate),
            endDate: this.toDateOnly(item.endDate),
            status,
        };
    }
    audit(tx, tenant, schoolId, action, entityId, metadata) {
        return tx.auditLog.create({
            data: {
                schoolId,
                actorUserId: tenant.user.id,
                action,
                entityType: 'academic_year',
                entityId,
                metadata,
            },
        });
    }
};
AcademicYearsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], AcademicYearsService);
export { AcademicYearsService };
//# sourceMappingURL=academic-years.service.js.map