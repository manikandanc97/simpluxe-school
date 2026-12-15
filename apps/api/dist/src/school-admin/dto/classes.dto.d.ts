export declare class ListClassesQueryDto {
    academicYearId?: string;
}
export declare class CreateClassDto {
    name: string;
    displayOrder?: number;
}
export declare class UpdateClassDto {
    name?: string;
    displayOrder?: number;
}
export declare class CreateSectionDto {
    academicYearId: string;
    name: string;
    capacity?: number | null;
}
export declare class UpdateSectionDto {
    name?: string;
    capacity?: number | null;
}
