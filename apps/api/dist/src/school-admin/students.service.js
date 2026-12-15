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
import { EnrollmentStatus, MembershipRole, StudentStatus, } from '../../generated/prisma/enums.js';
import { buildStudentEncryptionData, computeStudentAdmissionNoHash, decryptEnrollmentRollNumber, decryptStudentFields, encryptEnrollmentRollNumber, } from '../crypto/encrypted-fields.helper.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
import { StudentStatusFilter, } from './dto/students.dto.js';
function isUniqueConstraintError(error) {
    return (error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002');
}
function validateIsoDateOnly(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
    if (!match) {
        throw new BadRequestException('dateOfBirth must be in YYYY-MM-DD format.');
    }
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const parsed = new Date(Date.UTC(year, month - 1, day));
    if (parsed.getUTCFullYear() !== year ||
        parsed.getUTCMonth() !== month - 1 ||
        parsed.getUTCDate() !== day) {
        throw new BadRequestException('dateOfBirth is not a valid calendar date.');
    }
    const now = new Date();
    const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    if (parsed.getTime() > todayUtc) {
        throw new BadRequestException('dateOfBirth cannot be in the future.');
    }
}
let StudentsService = class StudentsService {
    tenantContextService;
    encryptionService;
    constructor(tenantContextService, encryptionService) {
        this.tenantContextService = tenantContextService;
        this.encryptionService = encryptionService;
    }
    assertSchoolAdmin(tenant) {
        if (tenant.isSuperAdmin ||
            !tenant.activeSchoolId ||
            !tenant.activeRoles.includes(MembershipRole.SCHOOL_ADMIN)) {
            throw new ForbiddenException('School Admin access required');
        }
        return tenant.activeSchoolId;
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
    mapEnrollment(schoolId, row) {
        return {
            id: row.id,
            academicYearId: row.academicYearId,
            academicYearName: row.academicYear.name,
            academicYearIsCurrent: row.academicYear.isCurrent,
            classId: row.section.class.id,
            className: row.section.class.name,
            sectionId: row.sectionId,
            sectionName: row.section.name,
            rollNumber: decryptEnrollmentRollNumber(this.encryptionService, schoolId, row.id, row.rollNumberEncrypted),
            status: row.status,
            previousEnrollmentId: row.previousEnrollmentId,
            effectiveFrom: row.effectiveFrom,
            effectiveTo: row.effectiveTo,
            createdAt: row.createdAt,
        };
    }
    async validateSectionAndAcademicYear(tx, schoolId, academicYearId, sectionId, classId) {
        const [academicYear, section] = await Promise.all([
            tx.academicYear.findFirst({
                where: { id: academicYearId, schoolId },
                select: { id: true, name: true },
            }),
            tx.section.findFirst({
                where: { id: sectionId, schoolId },
                select: {
                    id: true,
                    name: true,
                    academicYearId: true,
                    classId: true,
                    capacity: true,
                },
            }),
        ]);
        if (!academicYear) {
            throw new NotFoundException('Academic year not found.');
        }
        if (!section) {
            throw new NotFoundException('Section not found.');
        }
        if (section.academicYearId !== academicYearId) {
            throw new BadRequestException('Selected section does not belong to the selected academic year.');
        }
        if (classId && section.classId !== classId) {
            throw new BadRequestException('Selected section does not belong to the selected class.');
        }
        return section;
    }
    async assertSectionCapacity(tx, schoolId, academicYearId, section, excludeStudentId) {
        if (section.capacity === null)
            return;
        const activeCount = await tx.studentEnrollment.count({
            where: {
                schoolId,
                academicYearId,
                sectionId: section.id,
                status: EnrollmentStatus.ACTIVE,
                ...(excludeStudentId ? { studentId: { not: excludeStudentId } } : {}),
            },
        });
        if (activeCount >= section.capacity) {
            throw new ConflictException(`Section "${section.name}" has reached its capacity of ${section.capacity}.`);
        }
    }
    async assertUniqueAdmissionNo(tx, schoolId, admissionNo, excludeStudentId) {
        const admissionNoHash = computeStudentAdmissionNoHash(this.encryptionService, schoolId, admissionNo);
        const existing = await tx.student.findFirst({
            where: {
                schoolId,
                admissionNoHash,
                ...(excludeStudentId ? { id: { not: excludeStudentId } } : {}),
            },
            select: { id: true },
        });
        if (existing) {
            throw new ConflictException('A student with this admission number already exists in this school.');
        }
    }
    async list(tenant, query) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const { academicYears, selectedAcademicYearId } = await this.resolveAcademicYears(tx, schoolId, query.academicYearId);
            const [classes, sections, enrollmentCounts, students] = await Promise.all([
                tx.class.findMany({
                    where: { schoolId },
                    orderBy: [{ displayOrder: 'asc' }, { name: 'asc' }],
                    select: {
                        id: true,
                        name: true,
                        displayOrder: true,
                    },
                }),
                selectedAcademicYearId
                    ? tx.section.findMany({
                        where: { schoolId, academicYearId: selectedAcademicYearId },
                        orderBy: [{ name: 'asc' }],
                        select: {
                            id: true,
                            name: true,
                            classId: true,
                            academicYearId: true,
                            capacity: true,
                        },
                    })
                    : Promise.resolve([]),
                selectedAcademicYearId
                    ? tx.studentEnrollment.groupBy({
                        by: ['sectionId'],
                        where: {
                            schoolId,
                            academicYearId: selectedAcademicYearId,
                            status: EnrollmentStatus.ACTIVE,
                        },
                        _count: { _all: true },
                    })
                    : Promise.resolve([]),
                tx.student.findMany({
                    where: { schoolId },
                    orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
                    select: {
                        id: true,
                        schoolId: true,
                        admissionNoEncrypted: true,
                        admissionNoHash: true,
                        firstNameEncrypted: true,
                        lastNameEncrypted: true,
                        dateOfBirthEncrypted: true,
                        status: true,
                        createdAt: true,
                        updatedAt: true,
                        enrollments: {
                            where: selectedAcademicYearId
                                ? { schoolId, academicYearId: selectedAcademicYearId }
                                : { schoolId },
                            orderBy: [{ status: 'asc' }, { createdAt: 'desc' }],
                            select: {
                                id: true,
                                academicYearId: true,
                                sectionId: true,
                                rollNumberEncrypted: true,
                                status: true,
                                previousEnrollmentId: true,
                                effectiveFrom: true,
                                effectiveTo: true,
                                createdAt: true,
                                academicYear: {
                                    select: {
                                        id: true,
                                        name: true,
                                        isCurrent: true,
                                    },
                                },
                                section: {
                                    select: {
                                        id: true,
                                        name: true,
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
                }),
            ]);
            const countBySection = new Map();
            for (const group of enrollmentCounts) {
                countBySection.set(group.sectionId, group._count._all);
            }
            const sectionsByClass = new Map();
            for (const section of sections) {
                const list = sectionsByClass.get(section.classId) ?? [];
                list.push({
                    ...section,
                    enrolledStudentCount: countBySection.get(section.id) ?? 0,
                });
                sectionsByClass.set(section.classId, list);
            }
            const classOptions = classes.map((cls) => ({
                ...cls,
                sections: sectionsByClass.get(cls.id) ?? [],
            }));
            const allStudents = students.map((row) => {
                const decrypted = decryptStudentFields(this.encryptionService, row);
                const rawEnrollments = Array.isArray(row.enrollments)
                    ? row.enrollments
                    : [];
                const activeOrLatest = rawEnrollments.find((e) => e.status === EnrollmentStatus.ACTIVE) ??
                    rawEnrollments[0] ??
                    null;
                return {
                    id: row.id,
                    admissionNo: decrypted.admissionNo,
                    firstName: decrypted.firstName,
                    lastName: decrypted.lastName,
                    fullName: decrypted.fullName,
                    dateOfBirth: decrypted.dateOfBirth,
                    status: row.status,
                    currentEnrollment: activeOrLatest
                        ? this.mapEnrollment(schoolId, activeOrLatest)
                        : null,
                    createdAt: row.createdAt,
                    updatedAt: row.updatedAt,
                    _admissionNoHash: row.admissionNoHash,
                };
            });
            const activeStudentsCount = allStudents.filter((student) => student.status === StudentStatus.ACTIVE).length;
            const summary = {
                totalStudents: allStudents.length,
                activeStudents: activeStudentsCount,
                inactiveStudents: allStudents.length - activeStudentsCount,
            };
            const statusFilter = query.status ?? StudentStatusFilter.ALL;
            const searchRaw = query.search?.trim() ?? '';
            const searchTerm = searchRaw.toLowerCase();
            const searchAdmissionHash = searchRaw
                ? computeStudentAdmissionNoHash(this.encryptionService, schoolId, searchRaw)
                : null;
            const filtered = allStudents.filter((student) => {
                if (statusFilter !== StudentStatusFilter.ALL &&
                    student.status !== statusFilter) {
                    return false;
                }
                if (query.classId &&
                    student.currentEnrollment?.classId !== query.classId) {
                    return false;
                }
                if (query.sectionId &&
                    student.currentEnrollment?.sectionId !== query.sectionId) {
                    return false;
                }
                if (!searchTerm)
                    return true;
                if (searchAdmissionHash &&
                    student._admissionNoHash === searchAdmissionHash) {
                    return true;
                }
                return (student.admissionNo.toLowerCase().includes(searchTerm) ||
                    student.fullName.toLowerCase().includes(searchTerm) ||
                    student.firstName.toLowerCase().includes(searchTerm) ||
                    student.lastName.toLowerCase().includes(searchTerm) ||
                    (student.currentEnrollment?.rollNumber
                        ?.toLowerCase()
                        .includes(searchTerm) ??
                        false) ||
                    (student.currentEnrollment?.className
                        .toLowerCase()
                        .includes(searchTerm) ??
                        false) ||
                    (student.currentEnrollment?.sectionName
                        .toLowerCase()
                        .includes(searchTerm) ??
                        false));
            });
            const pageSize = query.pageSize ?? 10;
            const totalItems = filtered.length;
            const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
            const page = Math.min(query.page ?? 1, totalPages);
            const startIndex = (page - 1) * pageSize;
            const items = filtered
                .slice(startIndex, startIndex + pageSize)
                .map(({ _admissionNoHash: _hash, ...item }) => item);
            return {
                academicYears,
                selectedAcademicYearId,
                classes: classOptions,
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
    async findOne(tenant, studentId, academicYearId) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const { selectedAcademicYearId } = await this.resolveAcademicYears(tx, schoolId, academicYearId);
            const student = await tx.student.findFirst({
                where: { id: studentId, schoolId },
                select: {
                    id: true,
                    schoolId: true,
                    admissionNoEncrypted: true,
                    firstNameEncrypted: true,
                    lastNameEncrypted: true,
                    dateOfBirthEncrypted: true,
                    status: true,
                    createdAt: true,
                    updatedAt: true,
                    enrollments: {
                        orderBy: [{ effectiveFrom: 'desc' }, { createdAt: 'desc' }],
                        select: {
                            id: true,
                            academicYearId: true,
                            sectionId: true,
                            rollNumberEncrypted: true,
                            status: true,
                            previousEnrollmentId: true,
                            effectiveFrom: true,
                            effectiveTo: true,
                            createdAt: true,
                            academicYear: {
                                select: {
                                    id: true,
                                    name: true,
                                    isCurrent: true,
                                },
                            },
                            section: {
                                select: {
                                    id: true,
                                    name: true,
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
            if (!student) {
                throw new NotFoundException('Student not found.');
            }
            const decrypted = decryptStudentFields(this.encryptionService, student);
            const enrollments = student.enrollments.map((enrollment) => this.mapEnrollment(schoolId, enrollment));
            const currentEnrollment = enrollments.find((e) => e.status === EnrollmentStatus.ACTIVE &&
                (!selectedAcademicYearId ||
                    e.academicYearId === selectedAcademicYearId)) ??
                enrollments.find((e) => e.status === EnrollmentStatus.ACTIVE) ??
                enrollments[0] ??
                null;
            return {
                id: student.id,
                admissionNo: decrypted.admissionNo,
                firstName: decrypted.firstName,
                lastName: decrypted.lastName,
                fullName: decrypted.fullName,
                dateOfBirth: decrypted.dateOfBirth,
                status: student.status,
                currentEnrollment,
                enrollments,
                createdAt: student.createdAt,
                updatedAt: student.updatedAt,
            };
        });
    }
    async create(tenant, dto) {
        const schoolId = this.assertSchoolAdmin(tenant);
        if (dto.dateOfBirth) {
            validateIsoDateOnly(dto.dateOfBirth);
        }
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            await this.assertUniqueAdmissionNo(tx, schoolId, dto.admissionNo);
            const section = await this.validateSectionAndAcademicYear(tx, schoolId, dto.academicYearId, dto.sectionId, dto.classId);
            await this.assertSectionCapacity(tx, schoolId, dto.academicYearId, section);
            const studentId = randomUUID();
            const enrollmentId = randomUUID();
            const status = dto.status ?? StudentStatus.ACTIVE;
            const studentEncData = buildStudentEncryptionData(this.encryptionService, schoolId, studentId, {
                admissionNo: dto.admissionNo,
                firstName: dto.firstName,
                lastName: dto.lastName,
                dateOfBirth: dto.dateOfBirth ?? null,
            });
            try {
                await tx.student.create({
                    data: {
                        id: studentId,
                        schoolId,
                        admissionNoEncrypted: studentEncData.admissionNoEncrypted,
                        admissionNoHash: studentEncData.admissionNoHash,
                        firstNameEncrypted: studentEncData.firstNameEncrypted,
                        lastNameEncrypted: studentEncData.lastNameEncrypted,
                        dateOfBirthEncrypted: studentEncData.dateOfBirthEncrypted ?? null,
                        status,
                    },
                });
                await tx.studentEnrollment.create({
                    data: {
                        id: enrollmentId,
                        schoolId,
                        studentId,
                        academicYearId: dto.academicYearId,
                        sectionId: section.id,
                        rollNumberEncrypted: encryptEnrollmentRollNumber(this.encryptionService, schoolId, enrollmentId, dto.rollNumber ?? null),
                        status: EnrollmentStatus.ACTIVE,
                        effectiveFrom: new Date(),
                    },
                });
            }
            catch (error) {
                if (isUniqueConstraintError(error)) {
                    throw new ConflictException('A student with this admission number already exists in this school.');
                }
                throw error;
            }
            await tx.auditLog.create({
                data: {
                    schoolId,
                    actorUserId: tenant.user.id,
                    action: 'STUDENT_CREATED',
                    entityType: 'Student',
                    entityId: studentId,
                    metadata: this.encryptionService.sanitizeAuditMetadata({
                        academicYearId: dto.academicYearId,
                        classId: section.classId,
                        sectionId: section.id,
                        enrollmentId,
                        status,
                    }),
                },
            });
            const created = await tx.student.findFirst({
                where: { id: studentId, schoolId },
                select: {
                    id: true,
                    schoolId: true,
                    admissionNoEncrypted: true,
                    firstNameEncrypted: true,
                    lastNameEncrypted: true,
                    dateOfBirthEncrypted: true,
                    status: true,
                    createdAt: true,
                    updatedAt: true,
                    enrollments: {
                        orderBy: [{ effectiveFrom: 'desc' }, { createdAt: 'desc' }],
                        select: {
                            id: true,
                            academicYearId: true,
                            sectionId: true,
                            rollNumberEncrypted: true,
                            status: true,
                            previousEnrollmentId: true,
                            effectiveFrom: true,
                            effectiveTo: true,
                            createdAt: true,
                            academicYear: {
                                select: { id: true, name: true, isCurrent: true },
                            },
                            section: {
                                select: {
                                    id: true,
                                    name: true,
                                    class: { select: { id: true, name: true } },
                                },
                            },
                        },
                    },
                },
            });
            if (!created) {
                throw new NotFoundException('Student not found after creation.');
            }
            const decrypted = decryptStudentFields(this.encryptionService, created);
            const enrollments = created.enrollments.map((enrollment) => this.mapEnrollment(schoolId, enrollment));
            return {
                id: created.id,
                admissionNo: decrypted.admissionNo,
                firstName: decrypted.firstName,
                lastName: decrypted.lastName,
                fullName: decrypted.fullName,
                dateOfBirth: decrypted.dateOfBirth,
                status: created.status,
                currentEnrollment: enrollments[0] ?? null,
                enrollments,
                createdAt: created.createdAt,
                updatedAt: created.updatedAt,
            };
        });
    }
    async update(tenant, studentId, dto) {
        const schoolId = this.assertSchoolAdmin(tenant);
        if (dto.dateOfBirth) {
            validateIsoDateOnly(dto.dateOfBirth);
        }
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const existing = await tx.student.findFirst({
                where: { id: studentId, schoolId },
                select: {
                    id: true,
                    status: true,
                    enrollments: {
                        orderBy: [{ effectiveFrom: 'desc' }, { createdAt: 'desc' }],
                        select: {
                            id: true,
                            academicYearId: true,
                            sectionId: true,
                            status: true,
                        },
                    },
                },
            });
            if (!existing) {
                throw new NotFoundException('Student not found.');
            }
            if (dto.admissionNo !== undefined) {
                await this.assertUniqueAdmissionNo(tx, schoolId, dto.admissionNo, studentId);
            }
            const studentEncData = buildStudentEncryptionData(this.encryptionService, schoolId, studentId, {
                ...(dto.admissionNo !== undefined
                    ? { admissionNo: dto.admissionNo }
                    : {}),
                ...(dto.firstName !== undefined ? { firstName: dto.firstName } : {}),
                ...(dto.lastName !== undefined ? { lastName: dto.lastName } : {}),
                ...(dto.dateOfBirth !== undefined
                    ? { dateOfBirth: dto.dateOfBirth }
                    : {}),
            });
            const updatedFields = [];
            if (dto.admissionNo !== undefined)
                updatedFields.push('admissionNo');
            if (dto.firstName !== undefined)
                updatedFields.push('firstName');
            if (dto.lastName !== undefined)
                updatedFields.push('lastName');
            if (dto.dateOfBirth !== undefined)
                updatedFields.push('dateOfBirth');
            if (dto.status !== undefined && dto.status !== existing.status) {
                updatedFields.push('status');
            }
            if (Object.keys(studentEncData).length > 0 ||
                dto.status !== undefined) {
                try {
                    await tx.student.update({
                        where: { id: studentId },
                        data: {
                            ...studentEncData,
                            ...(dto.status !== undefined ? { status: dto.status } : {}),
                        },
                    });
                }
                catch (error) {
                    if (isUniqueConstraintError(error)) {
                        throw new ConflictException('A student with this admission number already exists in this school.');
                    }
                    throw error;
                }
            }
            let enrollmentAction = null;
            let targetSectionId;
            let targetAcademicYearId = dto.academicYearId;
            if (!targetAcademicYearId) {
                const activeEnrollment = existing.enrollments.find((e) => e.status === EnrollmentStatus.ACTIVE);
                targetAcademicYearId = activeEnrollment?.academicYearId;
            }
            if (dto.sectionId) {
                if (!targetAcademicYearId) {
                    const { selectedAcademicYearId } = await this.resolveAcademicYears(tx, schoolId);
                    if (!selectedAcademicYearId) {
                        throw new BadRequestException('Academic year is required.');
                    }
                    targetAcademicYearId = selectedAcademicYearId;
                }
                const section = await this.validateSectionAndAcademicYear(tx, schoolId, targetAcademicYearId, dto.sectionId, dto.classId);
                targetSectionId = section.id;
                const existingActiveInYear = existing.enrollments.find((e) => e.academicYearId === targetAcademicYearId &&
                    e.status === EnrollmentStatus.ACTIVE);
                if (existingActiveInYear &&
                    existingActiveInYear.sectionId === section.id) {
                    if (dto.rollNumber !== undefined) {
                        await tx.studentEnrollment.update({
                            where: { id: existingActiveInYear.id },
                            data: {
                                rollNumberEncrypted: encryptEnrollmentRollNumber(this.encryptionService, schoolId, existingActiveInYear.id, dto.rollNumber),
                            },
                        });
                        updatedFields.push('rollNumber');
                    }
                }
                else {
                    await this.assertSectionCapacity(tx, schoolId, targetAcademicYearId, section, studentId);
                    const today = new Date();
                    if (existingActiveInYear) {
                        await tx.studentEnrollment.update({
                            where: { id: existingActiveInYear.id },
                            data: {
                                status: EnrollmentStatus.TRANSFERRED,
                                effectiveTo: today,
                            },
                        });
                        enrollmentAction = 'STUDENT_SECTION_TRANSFERRED';
                    }
                    else {
                        enrollmentAction = 'STUDENT_ENROLLED';
                    }
                    const newEnrollmentId = randomUUID();
                    await tx.studentEnrollment.create({
                        data: {
                            id: newEnrollmentId,
                            schoolId,
                            studentId,
                            academicYearId: targetAcademicYearId,
                            sectionId: section.id,
                            rollNumberEncrypted: encryptEnrollmentRollNumber(this.encryptionService, schoolId, newEnrollmentId, dto.rollNumber ?? null),
                            status: EnrollmentStatus.ACTIVE,
                            previousEnrollmentId: existingActiveInYear?.id ?? null,
                            effectiveFrom: today,
                        },
                    });
                    updatedFields.push('sectionId');
                }
            }
            else if (dto.rollNumber !== undefined && targetAcademicYearId) {
                const existingActiveInYear = existing.enrollments.find((e) => e.academicYearId === targetAcademicYearId &&
                    e.status === EnrollmentStatus.ACTIVE);
                if (existingActiveInYear) {
                    await tx.studentEnrollment.update({
                        where: { id: existingActiveInYear.id },
                        data: {
                            rollNumberEncrypted: encryptEnrollmentRollNumber(this.encryptionService, schoolId, existingActiveInYear.id, dto.rollNumber),
                        },
                    });
                    updatedFields.push('rollNumber');
                }
            }
            if (updatedFields.length > 0 || enrollmentAction) {
                await tx.auditLog.create({
                    data: {
                        schoolId,
                        actorUserId: tenant.user.id,
                        action: enrollmentAction ?? 'STUDENT_UPDATED',
                        entityType: 'Student',
                        entityId: studentId,
                        metadata: this.encryptionService.sanitizeAuditMetadata({
                            updatedFields,
                            ...(targetAcademicYearId
                                ? { academicYearId: targetAcademicYearId }
                                : {}),
                            ...(targetSectionId ? { sectionId: targetSectionId } : {}),
                        }),
                    },
                });
            }
            const updated = await tx.student.findFirst({
                where: { id: studentId, schoolId },
                select: {
                    id: true,
                    schoolId: true,
                    admissionNoEncrypted: true,
                    firstNameEncrypted: true,
                    lastNameEncrypted: true,
                    dateOfBirthEncrypted: true,
                    status: true,
                    createdAt: true,
                    updatedAt: true,
                    enrollments: {
                        orderBy: [{ effectiveFrom: 'desc' }, { createdAt: 'desc' }],
                        select: {
                            id: true,
                            academicYearId: true,
                            sectionId: true,
                            rollNumberEncrypted: true,
                            status: true,
                            previousEnrollmentId: true,
                            effectiveFrom: true,
                            effectiveTo: true,
                            createdAt: true,
                            academicYear: {
                                select: { id: true, name: true, isCurrent: true },
                            },
                            section: {
                                select: {
                                    id: true,
                                    name: true,
                                    class: { select: { id: true, name: true } },
                                },
                            },
                        },
                    },
                },
            });
            if (!updated) {
                throw new NotFoundException('Student not found.');
            }
            const decrypted = decryptStudentFields(this.encryptionService, updated);
            const enrollments = updated.enrollments.map((enrollment) => this.mapEnrollment(schoolId, enrollment));
            const currentEnrollment = enrollments.find((e) => e.status === EnrollmentStatus.ACTIVE) ??
                enrollments[0] ??
                null;
            return {
                id: updated.id,
                admissionNo: decrypted.admissionNo,
                firstName: decrypted.firstName,
                lastName: decrypted.lastName,
                fullName: decrypted.fullName,
                dateOfBirth: decrypted.dateOfBirth,
                status: updated.status,
                currentEnrollment,
                enrollments,
                createdAt: updated.createdAt,
                updatedAt: updated.updatedAt,
            };
        });
    }
    async updateStatus(tenant, studentId, dto) {
        const schoolId = this.assertSchoolAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const existing = await tx.student.findFirst({
                where: { id: studentId, schoolId },
                select: { id: true, status: true },
            });
            if (!existing) {
                throw new NotFoundException('Student not found.');
            }
            const updated = await tx.student.update({
                where: { id: studentId },
                data: { status: dto.status },
                select: { id: true, status: true, updatedAt: true },
            });
            if (existing.status !== dto.status) {
                await tx.auditLog.create({
                    data: {
                        schoolId,
                        actorUserId: tenant.user.id,
                        action: dto.status === StudentStatus.ACTIVE
                            ? 'STUDENT_REACTIVATED'
                            : 'STUDENT_DEACTIVATED',
                        entityType: 'Student',
                        entityId: studentId,
                        metadata: this.encryptionService.sanitizeAuditMetadata({
                            previousStatus: existing.status,
                            nextStatus: dto.status,
                        }),
                    },
                });
            }
            return updated;
        });
    }
};
StudentsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [TenantContextService,
        EncryptionService])
], StudentsService);
export { StudentsService };
//# sourceMappingURL=students.service.js.map