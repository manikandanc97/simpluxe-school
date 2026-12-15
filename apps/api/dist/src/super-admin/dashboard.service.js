var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ForbiddenException, Injectable } from '@nestjs/common';
import { MembershipRole, SchoolStatus, StudentStatus, } from '../../generated/prisma/enums.js';
import { decryptSchoolFields, decryptUserFields, } from '../crypto/encrypted-fields.helper.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { TenantContextService } from '../tenant/tenant-context.service.js';
const RATE_PER_STUDENT_INR = 200;
const KOLKATA_TIMEZONE = 'Asia/Kolkata';
function formatKolkataYearMonth(date) {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: KOLKATA_TIMEZONE,
        year: 'numeric',
        month: '2-digit',
    }).formatToParts(date);
    const year = parts.find((p) => p.type === 'year')?.value ?? '1970';
    const month = parts.find((p) => p.type === 'month')?.value ?? '01';
    return `${year}-${month}`;
}
function buildRecentMonthBuckets(monthsCount, now = new Date()) {
    const currentKey = formatKolkataYearMonth(now);
    const [currYearStr, currMonthStr] = currentKey.split('-');
    const currYear = Number(currYearStr);
    const currMonthIndex = Number(currMonthStr) - 1;
    const buckets = [];
    for (let offset = monthsCount - 1; offset >= 0; offset -= 1) {
        const d = new Date(Date.UTC(currYear, currMonthIndex - offset, 15));
        const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
        const label = new Intl.DateTimeFormat('en-US', {
            month: 'short',
            timeZone: 'UTC',
        }).format(d);
        buckets.push({
            key,
            label,
            isCurrent: key === currentKey,
        });
    }
    return buckets;
}
function buildMonthBucketsFromStartKey(startKey, now = new Date()) {
    const currentKey = formatKolkataYearMonth(now);
    const [startYearStr, startMonthStr] = startKey.split('-');
    const [currYearStr, currMonthStr] = currentKey.split('-');
    const startTotalMonths = Number(startYearStr) * 12 + (Number(startMonthStr) - 1);
    const currTotalMonths = Number(currYearStr) * 12 + (Number(currMonthStr) - 1);
    if (currTotalMonths < startTotalMonths) {
        return buildRecentMonthBuckets(1, now);
    }
    const totalCount = currTotalMonths - startTotalMonths + 1;
    const includeYear = totalCount > 12;
    const buckets = [];
    for (let m = startTotalMonths; m <= currTotalMonths; m += 1) {
        const year = Math.floor(m / 12);
        const monthIndex = m % 12;
        const d = new Date(Date.UTC(year, monthIndex, 15));
        const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
        const label = new Intl.DateTimeFormat('en-US', {
            month: 'short',
            ...(includeYear ? { year: '2-digit' } : {}),
            timeZone: 'UTC',
        }).format(d);
        buckets.push({
            key,
            label,
            isCurrent: key === currentKey,
        });
    }
    return buckets;
}
let SuperAdminDashboardService = class SuperAdminDashboardService {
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
    async getOverview(tenant, range = '6m') {
        this.assertSuperAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const isAllTime = range === 'all';
            const monthsCount = range === '3m' ? 3 : range === '12m' ? 12 : 6;
            const defaultBuckets = buildRecentMonthBuckets(monthsCount);
            const oldestStart = isAllTime
                ? undefined
                : (() => {
                    const d = new Date(`${defaultBuckets[0].key}-01T00:00:00.000Z`);
                    d.setUTCDate(d.getUTCDate() - 1);
                    return d;
                })();
            const [totalSchools, activeSchools, totalStudents, eligibleStudents, recentCreatedDates, recentSchools,] = await Promise.all([
                tx.school.count(),
                tx.school.count({ where: { status: SchoolStatus.ACTIVE } }),
                tx.student.count(),
                tx.student.count({
                    where: {
                        status: StudentStatus.ACTIVE,
                        school: { status: SchoolStatus.ACTIVE },
                    },
                }),
                tx.school.findMany({
                    ...(oldestStart ? { where: { createdAt: { gte: oldestStart } } } : {}),
                    select: { createdAt: true },
                }),
                tx.school.findMany({
                    orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
                    take: 5,
                    select: {
                        id: true,
                        nameEncrypted: true,
                        codeEncrypted: true,
                        cityEncrypted: true,
                        status: true,
                        createdAt: true,
                        _count: {
                            select: {
                                students: true,
                            },
                        },
                    },
                }),
            ]);
            const countsByMonth = new Map();
            let earliestKey = null;
            for (const row of recentCreatedDates) {
                const key = formatKolkataYearMonth(row.createdAt);
                countsByMonth.set(key, (countsByMonth.get(key) ?? 0) + 1);
                if (!earliestKey || key < earliestKey) {
                    earliestKey = key;
                }
            }
            const buckets = isAllTime && earliestKey
                ? buildMonthBucketsFromStartKey(earliestKey)
                : defaultBuckets;
            return {
                range,
                metrics: {
                    totalSchools,
                    activeSchools,
                    totalStudents,
                    eligibleStudents,
                    annualPlanValueInr: eligibleStudents * RATE_PER_STUDENT_INR,
                    ratePerStudentInr: RATE_PER_STUDENT_INR,
                },
                onboardingByMonth: buckets.map((b) => ({
                    month: b.label,
                    schools: countsByMonth.get(b.key) ?? 0,
                    isCurrent: b.isCurrent,
                })),
                statusDistribution: {
                    total: totalSchools,
                    active: activeSchools,
                    inactive: Math.max(0, totalSchools - activeSchools),
                },
                recentSchools: recentSchools.map((s) => {
                    const dec = decryptSchoolFields(this.encryptionService, s);
                    return {
                        id: s.id,
                        name: dec.name,
                        code: dec.code,
                        city: dec.city,
                        status: s.status,
                        createdAt: s.createdAt,
                        studentCount: s._count.students,
                    };
                }),
            };
        });
    }
    async getSubscriptions(tenant) {
        this.assertSuperAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const [schools, academicYears] = await Promise.all([
                tx.school.findMany({
                    orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
                    select: {
                        id: true,
                        nameEncrypted: true,
                        codeEncrypted: true,
                        cityEncrypted: true,
                        status: true,
                        academicYears: {
                            where: { isCurrent: true },
                            select: { name: true },
                            take: 1,
                        },
                        _count: {
                            select: {
                                students: {
                                    where: { status: StudentStatus.ACTIVE },
                                },
                            },
                        },
                    },
                }),
                tx.academicYear.findMany({
                    distinct: ['name'],
                    orderBy: { name: 'desc' },
                    select: { name: true },
                }),
            ]);
            let estimatedAnnualPlanValueInr = 0;
            let activeSchoolsCount = 0;
            let totalEligibleStudents = 0;
            const items = schools.map((s) => {
                const studentCount = s._count.students;
                const isEligible = s.status === SchoolStatus.ACTIVE;
                const estimatedAnnualPlanInr = isEligible
                    ? studentCount * RATE_PER_STUDENT_INR
                    : 0;
                if (isEligible) {
                    activeSchoolsCount += 1;
                    totalEligibleStudents += studentCount;
                    estimatedAnnualPlanValueInr += estimatedAnnualPlanInr;
                }
                const dec = decryptSchoolFields(this.encryptionService, s);
                return {
                    schoolId: s.id,
                    schoolName: dec.name,
                    schoolCode: dec.code,
                    city: dec.city,
                    schoolStatus: s.status,
                    academicYear: s.academicYears[0]?.name ?? null,
                    studentCount,
                    estimatedAnnualPlanInr,
                };
            });
            return {
                ratePerStudentInr: RATE_PER_STUDENT_INR,
                billingAvailable: false,
                academicYears: academicYears.map((y) => y.name),
                summary: {
                    estimatedAnnualPlanValueInr,
                    activeSchoolsCount,
                    totalSchoolsCount: schools.length,
                    totalEligibleStudents,
                },
                items,
            };
        });
    }
    async getAnalytics(tenant, range) {
        this.assertSuperAdmin(tenant);
        const monthsCount = range === '3m' ? 3 : range === '12m' ? 12 : 6;
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const buckets = buildRecentMonthBuckets(monthsCount);
            const oldestStart = new Date(`${buckets[0].key}-01T00:00:00.000Z`);
            oldestStart.setUTCDate(oldestStart.getUTCDate() - 1);
            const [schools, totalStudents, eligibleStudents, recentStudents] = await Promise.all([
                tx.school.findMany({
                    select: {
                        id: true,
                        nameEncrypted: true,
                        codeEncrypted: true,
                        cityEncrypted: true,
                        status: true,
                        createdAt: true,
                        _count: {
                            select: {
                                students: true,
                            },
                        },
                    },
                }),
                tx.student.count(),
                tx.student.count({
                    where: {
                        status: StudentStatus.ACTIVE,
                        school: { status: SchoolStatus.ACTIVE },
                    },
                }),
                tx.student.findMany({
                    where: { createdAt: { gte: oldestStart } },
                    select: { createdAt: true },
                }),
            ]);
            let active = 0;
            let suspended = 0;
            let archived = 0;
            const locationMap = new Map();
            const schoolMonthCounts = new Map();
            for (const s of schools) {
                if (s.status === SchoolStatus.ACTIVE)
                    active += 1;
                else if (s.status === SchoolStatus.SUSPENDED)
                    suspended += 1;
                else if (s.status === SchoolStatus.ARCHIVED)
                    archived += 1;
                const dec = decryptSchoolFields(this.encryptionService, s);
                const cityLabel = dec.city.trim() || 'Unspecified';
                const existingLoc = locationMap.get(cityLabel) ?? {
                    city: cityLabel,
                    schools: 0,
                    students: 0,
                };
                existingLoc.schools += 1;
                existingLoc.students += s._count.students;
                locationMap.set(cityLabel, existingLoc);
                if (s.createdAt >= oldestStart) {
                    const key = formatKolkataYearMonth(s.createdAt);
                    schoolMonthCounts.set(key, (schoolMonthCounts.get(key) ?? 0) + 1);
                }
            }
            const studentMonthCounts = new Map();
            for (const st of recentStudents) {
                const key = formatKolkataYearMonth(st.createdAt);
                studentMonthCounts.set(key, (studentMonthCounts.get(key) ?? 0) + 1);
            }
            const locationDistribution = Array.from(locationMap.values()).sort((a, b) => b.schools - a.schools || b.students - a.students);
            return {
                range,
                billingAvailable: false,
                ratePerStudentInr: RATE_PER_STUDENT_INR,
                summary: {
                    totalSchools: schools.length,
                    activeSchools: active,
                    totalStudents,
                    eligibleStudents,
                    estimatedAnnualPlanValueInr: eligibleStudents * RATE_PER_STUDENT_INR,
                    statusDistribution: {
                        total: schools.length,
                        active,
                        suspended,
                        archived,
                        inactive: suspended + archived,
                    },
                    locationDistribution,
                },
                timeline: buckets.map((b) => ({
                    month: b.label,
                    onboardedSchools: schoolMonthCounts.get(b.key) ?? 0,
                    newStudents: studentMonthCounts.get(b.key) ?? 0,
                })),
            };
        });
    }
    async getAccessRoles(tenant) {
        this.assertSuperAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const [users, schools] = await Promise.all([
                tx.user.findMany({
                    orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
                    select: {
                        id: true,
                        emailEncrypted: true,
                        fullNameEncrypted: true,
                        phoneEncrypted: true,
                        isPlatformSuperAdmin: true,
                        status: true,
                        createdAt: true,
                        memberships: {
                            orderBy: { createdAt: 'asc' },
                            select: {
                                id: true,
                                role: true,
                                status: true,
                                schoolId: true,
                                createdAt: true,
                                school: {
                                    select: {
                                        id: true,
                                        nameEncrypted: true,
                                        codeEncrypted: true,
                                        cityEncrypted: true,
                                    },
                                },
                            },
                        },
                    },
                }),
                tx.school.findMany({
                    orderBy: { createdAt: 'desc' },
                    select: {
                        id: true,
                        nameEncrypted: true,
                        codeEncrypted: true,
                        cityEncrypted: true,
                    },
                }),
            ]);
            const accounts = [];
            const roleCounts = {
                SUPER_ADMIN: 0,
                SCHOOL_ADMIN: 0,
                TEACHER: 0,
                PARENT: 0,
            };
            let platformAdminsCount = 0;
            let schoolAdminsCount = 0;
            let activeAccountsCount = 0;
            let suspendedAccountsCount = 0;
            for (const user of users) {
                const decUser = decryptUserFields(this.encryptionService, user);
                if (user.isPlatformSuperAdmin) {
                    platformAdminsCount += 1;
                    roleCounts.SUPER_ADMIN += 1;
                    const derivedStatus = user.status === 'ACTIVE' ? 'ACTIVE' : 'SUSPENDED';
                    if (derivedStatus === 'ACTIVE')
                        activeAccountsCount += 1;
                    else
                        suspendedAccountsCount += 1;
                    accounts.push({
                        id: `super-${user.id}`,
                        userId: user.id,
                        fullName: decUser.fullName,
                        email: decUser.email,
                        phone: decUser.phone,
                        role: 'SUPER_ADMIN',
                        isPlatformSuperAdmin: true,
                        schoolId: null,
                        schoolName: null,
                        schoolCode: null,
                        status: derivedStatus,
                        createdAt: user.createdAt,
                    });
                }
                for (const m of user.memberships) {
                    const decSchool = decryptSchoolFields(this.encryptionService, m.school);
                    const roleKey = m.role === MembershipRole.SCHOOL_ADMIN
                        ? 'SCHOOL_ADMIN'
                        : m.role === MembershipRole.TEACHER
                            ? 'TEACHER'
                            : 'PARENT';
                    roleCounts[roleKey] += 1;
                    if (roleKey === 'SCHOOL_ADMIN') {
                        schoolAdminsCount += 1;
                    }
                    const derivedStatus = user.status !== 'ACTIVE' ? 'SUSPENDED' : m.status;
                    if (derivedStatus === 'ACTIVE')
                        activeAccountsCount += 1;
                    else if (derivedStatus === 'SUSPENDED')
                        suspendedAccountsCount += 1;
                    accounts.push({
                        id: m.id,
                        userId: user.id,
                        fullName: decUser.fullName,
                        email: decUser.email,
                        phone: decUser.phone,
                        role: roleKey,
                        isPlatformSuperAdmin: user.isPlatformSuperAdmin,
                        schoolId: m.school.id,
                        schoolName: decSchool.name,
                        schoolCode: decSchool.code,
                        status: derivedStatus,
                        createdAt: m.createdAt,
                    });
                }
            }
            return {
                mutationsAvailable: false,
                schools: schools.map((s) => {
                    const dec = decryptSchoolFields(this.encryptionService, s);
                    return { id: s.id, name: dec.name, code: dec.code };
                }),
                summary: {
                    platformAdminsCount,
                    schoolAdminsCount,
                    activeAccountsCount,
                    suspendedAccountsCount,
                    totalAccountsCount: accounts.length,
                    roleCounts,
                },
                accounts,
            };
        });
    }
    async getSettings(tenant) {
        this.assertSuperAdmin(tenant);
        return this.tenantContextService.runInContext(tenant, async (tx) => {
            const [schools, superAdminCount] = await Promise.all([
                tx.school.findMany({
                    orderBy: { createdAt: 'desc' },
                    select: {
                        id: true,
                        nameEncrypted: true,
                        codeEncrypted: true,
                        cityEncrypted: true,
                        status: true,
                    },
                }),
                tx.user.count({
                    where: { isPlatformSuperAdmin: true },
                }),
            ]);
            return {
                persistenceAvailable: false,
                defaultTimezone: KOLKATA_TIMEZONE,
                ratePerStudentInr: RATE_PER_STUDENT_INR,
                summary: {
                    totalSchools: schools.length,
                    activeSchools: schools.filter((s) => s.status === SchoolStatus.ACTIVE).length,
                    superAdminCount,
                },
                schools: schools.map((s) => {
                    const dec = decryptSchoolFields(this.encryptionService, s);
                    return {
                        id: s.id,
                        name: dec.name,
                        code: dec.code,
                        status: s.status,
                    };
                }),
            };
        });
    }
};
SuperAdminDashboardService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [TenantContextService,
        EncryptionService])
], SuperAdminDashboardService);
export { SuperAdminDashboardService };
//# sourceMappingURL=dashboard.service.js.map