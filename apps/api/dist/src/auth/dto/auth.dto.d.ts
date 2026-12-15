export declare class LoginDto {
    email: string;
    password: string;
    schoolId?: string;
}
export declare class RefreshDto {
    refreshToken: string;
    schoolId?: string;
}
export declare class SetupPasswordDto {
    accessToken: string;
    password: string;
}
