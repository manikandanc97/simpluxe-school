import type { TenantContext } from '../tenant/tenant.types.js';
import { AcademicYearsService } from './academic-years.service.js';
import { CreateAcademicYearDto, UpdateAcademicYearDto } from './dto/academic-years.dto.js';
export declare class AcademicYearsController {
    private readonly academicYears;
    constructor(academicYears: AcademicYearsService);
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
    update(tenant: TenantContext, id: string, dto: UpdateAcademicYearDto): Promise<{
        startDate: string;
        endDate: string;
        status: string;
        id: string;
        name: string;
        isCurrent: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    setCurrent(tenant: TenantContext, id: string): Promise<{
        isCurrent: boolean;
        status: string;
        startDate: string;
        endDate: string;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    delete(tenant: TenantContext, id: string): Promise<{
        deleted: boolean;
        id: string;
    }>;
}
