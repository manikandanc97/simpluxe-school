export declare const OAUTH_PORTALS: readonly ["common", "super-admin", "school-admin", "teacher", "parent"];
export type OAuthPortal = (typeof OAUTH_PORTALS)[number];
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
export declare class OAuthStartDto {
    redirectTo: string;
    portal: OAuthPortal;
    schoolId?: string;
}
export declare class OAuthCallbackDto {
    code: string;
    flowId: string;
    state: string;
    schoolId?: string;
}
