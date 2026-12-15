import { SchoolStatus } from '../../../generated/prisma/enums.js';
export declare class ListSchoolsQueryDto {
    search?: string;
    status?: SchoolStatus;
    page: number;
    pageSize: number;
}
export declare class CreateSchoolDto {
    name: string;
    code: string;
    city: string;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
}
export declare class UpdateSchoolDto {
    name?: string;
    code?: string;
    city?: string;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
}
export declare class UpdateSchoolStatusDto {
    status: SchoolStatus;
}
