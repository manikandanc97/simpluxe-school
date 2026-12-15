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
import { MembershipStatus, SchoolStatus, UserStatus, } from '../../generated/prisma/enums.js';
import { decryptSchoolFields, decryptUserFields, } from '../crypto/encrypted-fields.helper.js';
import { EncryptionService } from '../crypto/encryption.service.js';
import { isValidUuid, PrismaService } from '../database/prisma.service.js';
let TenantContextService = class TenantContextService {
    prisma;
    encryptionService;
    constructor(prisma, encryptionService) {
        this.prisma = prisma;
        this.encryptionService = encryptionService;
    }
    async resolveTenantContext(userId, requestedSchoolId) {
        if (!isValidUuid(userId)) {
            throw new ForbiddenException('Invalid authenticated user identifier');
        }
        const normalizedSchoolId = requestedSchoolId !== undefined && requestedSchoolId !== null
            ? requestedSchoolId.trim()
            : null;
        if (normalizedSchoolId !== null && !isValidUuid(normalizedSchoolId)) {
            throw new ForbiddenException('Invalid school identifier');
        }
        return this.prisma.runInTenantTransaction({
            userId,
            schoolId: null,
            isSuperAdmin: false,
            allowPreTenantLookup: true,
        }, async (tx) => {
            const userRow = await tx.user.findUnique({
                where: { id: userId },
                select: {
                    id: true,
                    emailEncrypted: true,
                    fullNameEncrypted: true,
                    status: true,
                    isPlatformSuperAdmin: true,
                },
            });
            if (!userRow || userRow.status !== UserStatus.ACTIVE) {
                throw new ForbiddenException('User account is disabled or inactive');
            }
            const decUser = decryptUserFields(this.encryptionService, userRow);
            const user = {
                id: userRow.id,
                email: decUser.email,
                fullName: decUser.fullName,
                status: userRow.status,
                isPlatformSuperAdmin: userRow.isPlatformSuperAdmin,
            };
            const membershipRows = await tx.schoolMembership.findMany({
                where: {
                    userId: user.id,
                    status: MembershipStatus.ACTIVE,
                    school: {
                        status: SchoolStatus.ACTIVE,
                    },
                },
                select: {
                    id: true,
                    schoolId: true,
                    role: true,
                    status: true,
                    school: {
                        select: {
                            id: true,
                            nameEncrypted: true,
                            codeEncrypted: true,
                            cityEncrypted: true,
                        },
                    },
                },
            });
            const memberships = membershipRows.map((row) => {
                const decSchool = decryptSchoolFields(this.encryptionService, row.school);
                return {
                    membershipId: row.id,
                    schoolId: row.schoolId,
                    schoolName: decSchool.name,
                    schoolCode: decSchool.code,
                    role: row.role,
                    status: row.status,
                };
            });
            const isSuperAdmin = user.isPlatformSuperAdmin === true &&
                user.status === UserStatus.ACTIVE;
            if (!isSuperAdmin && memberships.length === 0) {
                throw new ForbiddenException('No active school membership');
            }
            if (normalizedSchoolId === null) {
                return {
                    user,
                    isSuperAdmin,
                    memberships,
                    activeSchoolId: null,
                    activeRoles: [],
                };
            }
            const matchingMemberships = memberships.filter((m) => m.schoolId === normalizedSchoolId);
            if (!isSuperAdmin && matchingMemberships.length === 0) {
                throw new ForbiddenException('Access denied for the requested school');
            }
            return {
                user,
                isSuperAdmin,
                memberships,
                activeSchoolId: normalizedSchoolId,
                activeRoles: matchingMemberships.map((m) => m.role),
            };
        });
    }
    async runInContext(tenant, fn) {
        return this.prisma.runInTenantTransaction({
            userId: tenant.user.id,
            schoolId: tenant.activeSchoolId,
            isSuperAdmin: tenant.isSuperAdmin,
        }, fn);
    }
};
TenantContextService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        EncryptionService])
], TenantContextService);
export { TenantContextService };
//# sourceMappingURL=tenant-context.service.js.map