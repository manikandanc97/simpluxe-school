export declare class AssignSchoolAdministratorDto {
    fullName: string;
    email: string;
    phone?: string | null;
}
export declare class UpdateSchoolAdministratorStatusDto {
    status: 'ACTIVE' | 'SUSPENDED';
}
