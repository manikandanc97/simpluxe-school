export declare const SchoolStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly SUSPENDED: "SUSPENDED";
    readonly ARCHIVED: "ARCHIVED";
};
export type SchoolStatus = (typeof SchoolStatus)[keyof typeof SchoolStatus];
export declare const UserStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly DISABLED: "DISABLED";
};
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
export declare const MembershipRole: {
    readonly SCHOOL_ADMIN: "SCHOOL_ADMIN";
    readonly TEACHER: "TEACHER";
    readonly PARENT: "PARENT";
};
export type MembershipRole = (typeof MembershipRole)[keyof typeof MembershipRole];
export declare const MembershipStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly INVITED: "INVITED";
    readonly SUSPENDED: "SUSPENDED";
};
export type MembershipStatus = (typeof MembershipStatus)[keyof typeof MembershipStatus];
export declare const StudentStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly ALUMNI: "ALUMNI";
    readonly TRANSFERRED: "TRANSFERRED";
    readonly INACTIVE: "INACTIVE";
};
export type StudentStatus = (typeof StudentStatus)[keyof typeof StudentStatus];
export declare const EnrollmentStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly PROMOTED: "PROMOTED";
    readonly RETAINED: "RETAINED";
    readonly TRANSFERRED: "TRANSFERRED";
    readonly GRADUATED: "GRADUATED";
    readonly WITHDRAWN: "WITHDRAWN";
};
export type EnrollmentStatus = (typeof EnrollmentStatus)[keyof typeof EnrollmentStatus];
export declare const ParentRelationship: {
    readonly MOTHER: "MOTHER";
    readonly FATHER: "FATHER";
    readonly GUARDIAN: "GUARDIAN";
};
export type ParentRelationship = (typeof ParentRelationship)[keyof typeof ParentRelationship];
