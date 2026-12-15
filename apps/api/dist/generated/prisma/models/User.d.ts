import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type UserModel = runtime.Types.Result.DefaultSelection<Prisma.$UserPayload>;
export type AggregateUser = {
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type UserMinAggregateOutputType = {
    id: string | null;
    emailEncrypted: string | null;
    emailHash: string | null;
    fullNameEncrypted: string | null;
    phoneEncrypted: string | null;
    isPlatformSuperAdmin: boolean | null;
    status: $Enums.UserStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserMaxAggregateOutputType = {
    id: string | null;
    emailEncrypted: string | null;
    emailHash: string | null;
    fullNameEncrypted: string | null;
    phoneEncrypted: string | null;
    isPlatformSuperAdmin: boolean | null;
    status: $Enums.UserStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserCountAggregateOutputType = {
    id: number;
    emailEncrypted: number;
    emailHash: number;
    fullNameEncrypted: number;
    phoneEncrypted: number;
    isPlatformSuperAdmin: number;
    status: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type UserMinAggregateInputType = {
    id?: true;
    emailEncrypted?: true;
    emailHash?: true;
    fullNameEncrypted?: true;
    phoneEncrypted?: true;
    isPlatformSuperAdmin?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserMaxAggregateInputType = {
    id?: true;
    emailEncrypted?: true;
    emailHash?: true;
    fullNameEncrypted?: true;
    phoneEncrypted?: true;
    isPlatformSuperAdmin?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserCountAggregateInputType = {
    id?: true;
    emailEncrypted?: true;
    emailHash?: true;
    fullNameEncrypted?: true;
    phoneEncrypted?: true;
    isPlatformSuperAdmin?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type UserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | UserCountAggregateInputType;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type GetUserAggregateType<T extends UserAggregateArgs> = {
    [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser[P]> : Prisma.GetScalarType<T[P], AggregateUser[P]>;
};
export type UserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithAggregationInput | Prisma.UserOrderByWithAggregationInput[];
    by: Prisma.UserScalarFieldEnum[] | Prisma.UserScalarFieldEnum;
    having?: Prisma.UserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserCountAggregateInputType | true;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type UserGroupByOutputType = {
    id: string;
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted: string | null;
    isPlatformSuperAdmin: boolean;
    status: $Enums.UserStatus;
    createdAt: Date;
    updatedAt: Date;
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>;
}>>;
export type UserWhereInput = {
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    id?: Prisma.UuidFilter<"User"> | string;
    emailEncrypted?: Prisma.StringFilter<"User"> | string;
    emailHash?: Prisma.StringFilter<"User"> | string;
    fullNameEncrypted?: Prisma.StringFilter<"User"> | string;
    phoneEncrypted?: Prisma.StringNullableFilter<"User"> | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFilter<"User"> | boolean;
    status?: Prisma.EnumUserStatusFilter<"User"> | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    memberships?: Prisma.SchoolMembershipListRelationFilter;
    invitedMemberships?: Prisma.SchoolMembershipListRelationFilter;
    auditLogs?: Prisma.AuditLogListRelationFilter;
};
export type UserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    emailEncrypted?: Prisma.SortOrder;
    emailHash?: Prisma.SortOrder;
    fullNameEncrypted?: Prisma.SortOrder;
    phoneEncrypted?: Prisma.SortOrderInput | Prisma.SortOrder;
    isPlatformSuperAdmin?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    memberships?: Prisma.SchoolMembershipOrderByRelationAggregateInput;
    invitedMemberships?: Prisma.SchoolMembershipOrderByRelationAggregateInput;
    auditLogs?: Prisma.AuditLogOrderByRelationAggregateInput;
};
export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    emailHash?: string;
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    emailEncrypted?: Prisma.StringFilter<"User"> | string;
    fullNameEncrypted?: Prisma.StringFilter<"User"> | string;
    phoneEncrypted?: Prisma.StringNullableFilter<"User"> | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFilter<"User"> | boolean;
    status?: Prisma.EnumUserStatusFilter<"User"> | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    memberships?: Prisma.SchoolMembershipListRelationFilter;
    invitedMemberships?: Prisma.SchoolMembershipListRelationFilter;
    auditLogs?: Prisma.AuditLogListRelationFilter;
}, "id" | "emailHash">;
export type UserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    emailEncrypted?: Prisma.SortOrder;
    emailHash?: Prisma.SortOrder;
    fullNameEncrypted?: Prisma.SortOrder;
    phoneEncrypted?: Prisma.SortOrderInput | Prisma.SortOrder;
    isPlatformSuperAdmin?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.UserCountOrderByAggregateInput;
    _max?: Prisma.UserMaxOrderByAggregateInput;
    _min?: Prisma.UserMinOrderByAggregateInput;
};
export type UserScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"User"> | string;
    emailEncrypted?: Prisma.StringWithAggregatesFilter<"User"> | string;
    emailHash?: Prisma.StringWithAggregatesFilter<"User"> | string;
    fullNameEncrypted?: Prisma.StringWithAggregatesFilter<"User"> | string;
    phoneEncrypted?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    isPlatformSuperAdmin?: Prisma.BoolWithAggregatesFilter<"User"> | boolean;
    status?: Prisma.EnumUserStatusWithAggregatesFilter<"User"> | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
};
export type UserCreateInput = {
    id: string;
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
    isPlatformSuperAdmin?: boolean;
    status?: $Enums.UserStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.SchoolMembershipCreateNestedManyWithoutUserInput;
    invitedMemberships?: Prisma.SchoolMembershipCreateNestedManyWithoutInvitedByUserInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
};
export type UserUncheckedCreateInput = {
    id: string;
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
    isPlatformSuperAdmin?: boolean;
    status?: $Enums.UserStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.SchoolMembershipUncheckedCreateNestedManyWithoutUserInput;
    invitedMemberships?: Prisma.SchoolMembershipUncheckedCreateNestedManyWithoutInvitedByUserInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
};
export type UserUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    emailEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    emailHash?: Prisma.StringFieldUpdateOperationsInput | string;
    fullNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.SchoolMembershipUpdateManyWithoutUserNestedInput;
    invitedMemberships?: Prisma.SchoolMembershipUpdateManyWithoutInvitedByUserNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
};
export type UserUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    emailEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    emailHash?: Prisma.StringFieldUpdateOperationsInput | string;
    fullNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.SchoolMembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitedMemberships?: Prisma.SchoolMembershipUncheckedUpdateManyWithoutInvitedByUserNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
};
export type UserCreateManyInput = {
    id: string;
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
    isPlatformSuperAdmin?: boolean;
    status?: $Enums.UserStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    emailEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    emailHash?: Prisma.StringFieldUpdateOperationsInput | string;
    fullNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    emailEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    emailHash?: Prisma.StringFieldUpdateOperationsInput | string;
    fullNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    emailEncrypted?: Prisma.SortOrder;
    emailHash?: Prisma.SortOrder;
    fullNameEncrypted?: Prisma.SortOrder;
    phoneEncrypted?: Prisma.SortOrder;
    isPlatformSuperAdmin?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    emailEncrypted?: Prisma.SortOrder;
    emailHash?: Prisma.SortOrder;
    fullNameEncrypted?: Prisma.SortOrder;
    phoneEncrypted?: Prisma.SortOrder;
    isPlatformSuperAdmin?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    emailEncrypted?: Prisma.SortOrder;
    emailHash?: Prisma.SortOrder;
    fullNameEncrypted?: Prisma.SortOrder;
    phoneEncrypted?: Prisma.SortOrder;
    isPlatformSuperAdmin?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserScalarRelationFilter = {
    is?: Prisma.UserWhereInput;
    isNot?: Prisma.UserWhereInput;
};
export type UserNullableScalarRelationFilter = {
    is?: Prisma.UserWhereInput | null;
    isNot?: Prisma.UserWhereInput | null;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type EnumUserStatusFieldUpdateOperationsInput = {
    set?: $Enums.UserStatus;
};
export type UserCreateNestedOneWithoutMembershipsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMembershipsInput, Prisma.UserUncheckedCreateWithoutMembershipsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMembershipsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserCreateNestedOneWithoutInvitedMembershipsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutInvitedMembershipsInput, Prisma.UserUncheckedCreateWithoutInvitedMembershipsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutInvitedMembershipsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutMembershipsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMembershipsInput, Prisma.UserUncheckedCreateWithoutMembershipsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMembershipsInput;
    upsert?: Prisma.UserUpsertWithoutMembershipsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutMembershipsInput, Prisma.UserUpdateWithoutMembershipsInput>, Prisma.UserUncheckedUpdateWithoutMembershipsInput>;
};
export type UserUpdateOneWithoutInvitedMembershipsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutInvitedMembershipsInput, Prisma.UserUncheckedCreateWithoutInvitedMembershipsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutInvitedMembershipsInput;
    upsert?: Prisma.UserUpsertWithoutInvitedMembershipsInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutInvitedMembershipsInput, Prisma.UserUpdateWithoutInvitedMembershipsInput>, Prisma.UserUncheckedUpdateWithoutInvitedMembershipsInput>;
};
export type UserCreateNestedOneWithoutAuditLogsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAuditLogsInput, Prisma.UserUncheckedCreateWithoutAuditLogsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAuditLogsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutAuditLogsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAuditLogsInput, Prisma.UserUncheckedCreateWithoutAuditLogsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAuditLogsInput;
    upsert?: Prisma.UserUpsertWithoutAuditLogsInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutAuditLogsInput, Prisma.UserUpdateWithoutAuditLogsInput>, Prisma.UserUncheckedUpdateWithoutAuditLogsInput>;
};
export type UserCreateWithoutMembershipsInput = {
    id: string;
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
    isPlatformSuperAdmin?: boolean;
    status?: $Enums.UserStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    invitedMemberships?: Prisma.SchoolMembershipCreateNestedManyWithoutInvitedByUserInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
};
export type UserUncheckedCreateWithoutMembershipsInput = {
    id: string;
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
    isPlatformSuperAdmin?: boolean;
    status?: $Enums.UserStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    invitedMemberships?: Prisma.SchoolMembershipUncheckedCreateNestedManyWithoutInvitedByUserInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
};
export type UserCreateOrConnectWithoutMembershipsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutMembershipsInput, Prisma.UserUncheckedCreateWithoutMembershipsInput>;
};
export type UserCreateWithoutInvitedMembershipsInput = {
    id: string;
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
    isPlatformSuperAdmin?: boolean;
    status?: $Enums.UserStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.SchoolMembershipCreateNestedManyWithoutUserInput;
    auditLogs?: Prisma.AuditLogCreateNestedManyWithoutActorUserInput;
};
export type UserUncheckedCreateWithoutInvitedMembershipsInput = {
    id: string;
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
    isPlatformSuperAdmin?: boolean;
    status?: $Enums.UserStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.SchoolMembershipUncheckedCreateNestedManyWithoutUserInput;
    auditLogs?: Prisma.AuditLogUncheckedCreateNestedManyWithoutActorUserInput;
};
export type UserCreateOrConnectWithoutInvitedMembershipsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutInvitedMembershipsInput, Prisma.UserUncheckedCreateWithoutInvitedMembershipsInput>;
};
export type UserUpsertWithoutMembershipsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutMembershipsInput, Prisma.UserUncheckedUpdateWithoutMembershipsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutMembershipsInput, Prisma.UserUncheckedCreateWithoutMembershipsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutMembershipsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutMembershipsInput, Prisma.UserUncheckedUpdateWithoutMembershipsInput>;
};
export type UserUpdateWithoutMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    emailEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    emailHash?: Prisma.StringFieldUpdateOperationsInput | string;
    fullNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    invitedMemberships?: Prisma.SchoolMembershipUpdateManyWithoutInvitedByUserNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
};
export type UserUncheckedUpdateWithoutMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    emailEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    emailHash?: Prisma.StringFieldUpdateOperationsInput | string;
    fullNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    invitedMemberships?: Prisma.SchoolMembershipUncheckedUpdateManyWithoutInvitedByUserNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
};
export type UserUpsertWithoutInvitedMembershipsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutInvitedMembershipsInput, Prisma.UserUncheckedUpdateWithoutInvitedMembershipsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutInvitedMembershipsInput, Prisma.UserUncheckedCreateWithoutInvitedMembershipsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutInvitedMembershipsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutInvitedMembershipsInput, Prisma.UserUncheckedUpdateWithoutInvitedMembershipsInput>;
};
export type UserUpdateWithoutInvitedMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    emailEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    emailHash?: Prisma.StringFieldUpdateOperationsInput | string;
    fullNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.SchoolMembershipUpdateManyWithoutUserNestedInput;
    auditLogs?: Prisma.AuditLogUpdateManyWithoutActorUserNestedInput;
};
export type UserUncheckedUpdateWithoutInvitedMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    emailEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    emailHash?: Prisma.StringFieldUpdateOperationsInput | string;
    fullNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.SchoolMembershipUncheckedUpdateManyWithoutUserNestedInput;
    auditLogs?: Prisma.AuditLogUncheckedUpdateManyWithoutActorUserNestedInput;
};
export type UserCreateWithoutAuditLogsInput = {
    id: string;
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
    isPlatformSuperAdmin?: boolean;
    status?: $Enums.UserStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.SchoolMembershipCreateNestedManyWithoutUserInput;
    invitedMemberships?: Prisma.SchoolMembershipCreateNestedManyWithoutInvitedByUserInput;
};
export type UserUncheckedCreateWithoutAuditLogsInput = {
    id: string;
    emailEncrypted: string;
    emailHash: string;
    fullNameEncrypted: string;
    phoneEncrypted?: string | null;
    isPlatformSuperAdmin?: boolean;
    status?: $Enums.UserStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.SchoolMembershipUncheckedCreateNestedManyWithoutUserInput;
    invitedMemberships?: Prisma.SchoolMembershipUncheckedCreateNestedManyWithoutInvitedByUserInput;
};
export type UserCreateOrConnectWithoutAuditLogsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutAuditLogsInput, Prisma.UserUncheckedCreateWithoutAuditLogsInput>;
};
export type UserUpsertWithoutAuditLogsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutAuditLogsInput, Prisma.UserUncheckedUpdateWithoutAuditLogsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutAuditLogsInput, Prisma.UserUncheckedCreateWithoutAuditLogsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutAuditLogsInput, Prisma.UserUncheckedUpdateWithoutAuditLogsInput>;
};
export type UserUpdateWithoutAuditLogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    emailEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    emailHash?: Prisma.StringFieldUpdateOperationsInput | string;
    fullNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.SchoolMembershipUpdateManyWithoutUserNestedInput;
    invitedMemberships?: Prisma.SchoolMembershipUpdateManyWithoutInvitedByUserNestedInput;
};
export type UserUncheckedUpdateWithoutAuditLogsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    emailEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    emailHash?: Prisma.StringFieldUpdateOperationsInput | string;
    fullNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPlatformSuperAdmin?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumUserStatusFieldUpdateOperationsInput | $Enums.UserStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.SchoolMembershipUncheckedUpdateManyWithoutUserNestedInput;
    invitedMemberships?: Prisma.SchoolMembershipUncheckedUpdateManyWithoutInvitedByUserNestedInput;
};
export type UserCountOutputType = {
    memberships: number;
    invitedMemberships: number;
    auditLogs: number;
};
export type UserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    memberships?: boolean | UserCountOutputTypeCountMembershipsArgs;
    invitedMemberships?: boolean | UserCountOutputTypeCountInvitedMembershipsArgs;
    auditLogs?: boolean | UserCountOutputTypeCountAuditLogsArgs;
};
export type UserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserCountOutputTypeSelect<ExtArgs> | null;
};
export type UserCountOutputTypeCountMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SchoolMembershipWhereInput;
};
export type UserCountOutputTypeCountInvitedMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SchoolMembershipWhereInput;
};
export type UserCountOutputTypeCountAuditLogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditLogWhereInput;
};
export type UserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    emailEncrypted?: boolean;
    emailHash?: boolean;
    fullNameEncrypted?: boolean;
    phoneEncrypted?: boolean;
    isPlatformSuperAdmin?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    memberships?: boolean | Prisma.User$membershipsArgs<ExtArgs>;
    invitedMemberships?: boolean | Prisma.User$invitedMembershipsArgs<ExtArgs>;
    auditLogs?: boolean | Prisma.User$auditLogsArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user"]>;
export type UserSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    emailEncrypted?: boolean;
    emailHash?: boolean;
    fullNameEncrypted?: boolean;
    phoneEncrypted?: boolean;
    isPlatformSuperAdmin?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    emailEncrypted?: boolean;
    emailHash?: boolean;
    fullNameEncrypted?: boolean;
    phoneEncrypted?: boolean;
    isPlatformSuperAdmin?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectScalar = {
    id?: boolean;
    emailEncrypted?: boolean;
    emailHash?: boolean;
    fullNameEncrypted?: boolean;
    phoneEncrypted?: boolean;
    isPlatformSuperAdmin?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type UserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "emailEncrypted" | "emailHash" | "fullNameEncrypted" | "phoneEncrypted" | "isPlatformSuperAdmin" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>;
export type UserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    memberships?: boolean | Prisma.User$membershipsArgs<ExtArgs>;
    invitedMemberships?: boolean | Prisma.User$invitedMembershipsArgs<ExtArgs>;
    auditLogs?: boolean | Prisma.User$auditLogsArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type UserIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type UserIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $UserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "User";
    objects: {
        memberships: Prisma.$SchoolMembershipPayload<ExtArgs>[];
        invitedMemberships: Prisma.$SchoolMembershipPayload<ExtArgs>[];
        auditLogs: Prisma.$AuditLogPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        emailEncrypted: string;
        emailHash: string;
        fullNameEncrypted: string;
        phoneEncrypted: string | null;
        isPlatformSuperAdmin: boolean;
        status: $Enums.UserStatus;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["user"]>;
    composites: {};
};
export type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserPayload, S>;
export type UserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserCountAggregateInputType | true;
};
export interface UserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['User'];
        meta: {
            name: 'User';
        };
    };
    findUnique<T extends UserFindUniqueArgs>(args: Prisma.SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends UserFindFirstArgs>(args?: Prisma.SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends UserFindManyArgs>(args?: Prisma.SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends UserCreateArgs>(args: Prisma.SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends UserCreateManyArgs>(args?: Prisma.SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends UserDeleteArgs>(args: Prisma.SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends UserUpdateArgs>(args: Prisma.SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends UserDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends UserUpdateManyArgs>(args: Prisma.SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends UserUpsertArgs>(args: Prisma.SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends UserCountArgs>(args?: Prisma.Subset<T, UserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserCountAggregateOutputType> : number>;
    aggregate<T extends UserAggregateArgs>(args: Prisma.Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>;
    groupBy<T extends UserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserGroupByArgs['orderBy'];
    } : {
        orderBy?: UserGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: UserFieldRefs;
}
export interface Prisma__UserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    memberships<T extends Prisma.User$membershipsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$membershipsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    invitedMemberships<T extends Prisma.User$invitedMembershipsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$invitedMembershipsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    auditLogs<T extends Prisma.User$auditLogsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface UserFieldRefs {
    readonly id: Prisma.FieldRef<"User", 'String'>;
    readonly emailEncrypted: Prisma.FieldRef<"User", 'String'>;
    readonly emailHash: Prisma.FieldRef<"User", 'String'>;
    readonly fullNameEncrypted: Prisma.FieldRef<"User", 'String'>;
    readonly phoneEncrypted: Prisma.FieldRef<"User", 'String'>;
    readonly isPlatformSuperAdmin: Prisma.FieldRef<"User", 'Boolean'>;
    readonly status: Prisma.FieldRef<"User", 'UserStatus'>;
    readonly createdAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"User", 'DateTime'>;
}
export type UserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
};
export type UserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
    where: Prisma.UserWhereUniqueInput;
};
export type UserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type UserUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type UserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
};
export type UserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type User$membershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipSelect<ExtArgs> | null;
    omit?: Prisma.SchoolMembershipOmit<ExtArgs> | null;
    include?: Prisma.SchoolMembershipInclude<ExtArgs> | null;
    where?: Prisma.SchoolMembershipWhereInput;
    orderBy?: Prisma.SchoolMembershipOrderByWithRelationInput | Prisma.SchoolMembershipOrderByWithRelationInput[];
    cursor?: Prisma.SchoolMembershipWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SchoolMembershipScalarFieldEnum | Prisma.SchoolMembershipScalarFieldEnum[];
};
export type User$invitedMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipSelect<ExtArgs> | null;
    omit?: Prisma.SchoolMembershipOmit<ExtArgs> | null;
    include?: Prisma.SchoolMembershipInclude<ExtArgs> | null;
    where?: Prisma.SchoolMembershipWhereInput;
    orderBy?: Prisma.SchoolMembershipOrderByWithRelationInput | Prisma.SchoolMembershipOrderByWithRelationInput[];
    cursor?: Prisma.SchoolMembershipWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SchoolMembershipScalarFieldEnum | Prisma.SchoolMembershipScalarFieldEnum[];
};
export type User$auditLogsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditLogSelect<ExtArgs> | null;
    omit?: Prisma.AuditLogOmit<ExtArgs> | null;
    include?: Prisma.AuditLogInclude<ExtArgs> | null;
    where?: Prisma.AuditLogWhereInput;
    orderBy?: Prisma.AuditLogOrderByWithRelationInput | Prisma.AuditLogOrderByWithRelationInput[];
    cursor?: Prisma.AuditLogWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditLogScalarFieldEnum | Prisma.AuditLogScalarFieldEnum[];
};
export type UserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
};
