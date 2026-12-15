import { PrismaService } from '../database/prisma.service.js';
import type { TenantContext } from '../tenant/tenant.types.js';
import type { CreateAcademicYearDto, UpdateAcademicYearDto } from './dto/academic-years.dto.js';
export declare class AcademicYearsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(tenant: TenantContext): Promise<{
        summary: {
            total: number;
            current: string | null;
        };
        items: {
            startDate: string;
            endDate: string;
            status: string;
            id: string;
            name: string;
            isCurrent: boolean;
            createdAt: Date;
            updatedAt: Date;
        }[];
    }>;
    create(tenant: TenantContext, dto: CreateAcademicYearDto): Promise<{
        startDate: string;
        endDate: string;
        status: string;
        id: string;
        name: string;
        isCurrent: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(tenant: TenantContext, academicYearId: string, dto: UpdateAcademicYearDto): Promise<{
        startDate: string;
        endDate: string;
        status: string;
        id: string;
        name: string;
        isCurrent: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    setCurrent(tenant: TenantContext, academicYearId: string): Promise<{
        isCurrent: boolean;
        status: string;
        startDate: string;
        endDate: string;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    delete(tenant: TenantContext, academicYearId: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
    private withTenant;
    private requireAcademicYear;
    private validateUniqueAndNonOverlapping;
    private parseAndValidateDates;
    private parseDate;
    private toDateOnly;
    private toResponse;
    private audit;
}
