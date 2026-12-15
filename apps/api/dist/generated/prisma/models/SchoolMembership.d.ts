import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SchoolMembershipModel = runtime.Types.Result.DefaultSelection<Prisma.$SchoolMembershipPayload>;
export type AggregateSchoolMembership = {
    _count: SchoolMembershipCountAggregateOutputType | null;
    _min: SchoolMembershipMinAggregateOutputType | null;
    _max: SchoolMembershipMaxAggregateOutputType | null;
};
export type SchoolMembershipMinAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    userId: string | null;
    role: $Enums.MembershipRole | null;
    status: $Enums.MembershipStatus | null;
    employeeIdEncrypted: string | null;
    employeeIdHash: string | null;
    invitedBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SchoolMembershipMaxAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    userId: string | null;
    role: $Enums.MembershipRole | null;
    status: $Enums.MembershipStatus | null;
    employeeIdEncrypted: string | null;
    employeeIdHash: string | null;
    invitedBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SchoolMembershipCountAggregateOutputType = {
    id: number;
    schoolId: number;
    userId: number;
    role: number;
    status: number;
    employeeIdEncrypted: number;
    employeeIdHash: number;
    invitedBy: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SchoolMembershipMinAggregateInputType = {
    id?: true;
    schoolId?: true;
    userId?: true;
    role?: true;
    status?: true;
    employeeIdEncrypted?: true;
    employeeIdHash?: true;
    invitedBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SchoolMembershipMaxAggregateInputType = {
    id?: true;
    schoolId?: true;
    userId?: true;
    role?: true;
    status?: true;
    employeeIdEncrypted?: true;
    employeeIdHash?: true;
    invitedBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SchoolMembershipCountAggregateInputType = {
    id?: true;
    schoolId?: true;
    userId?: true;
    role?: true;
    status?: true;
    employeeIdEncrypted?: true;
    employeeIdHash?: true;
    invitedBy?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SchoolMembershipAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SchoolMembershipWhereInput;
    orderBy?: Prisma.SchoolMembershipOrderByWithRelationInput | Prisma.SchoolMembershipOrderByWithRelationInput[];
    cursor?: Prisma.SchoolMembershipWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SchoolMembershipCountAggregateInputType;
    _min?: SchoolMembershipMinAggregateInputType;
    _max?: SchoolMembershipMaxAggregateInputType;
};
export type GetSchoolMembershipAggregateType<T extends SchoolMembershipAggregateArgs> = {
    [P in keyof T & keyof AggregateSchoolMembership]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSchoolMembership[P]> : Prisma.GetScalarType<T[P], AggregateSchoolMembership[P]>;
};
export type SchoolMembershipGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SchoolMembershipWhereInput;
    orderBy?: Prisma.SchoolMembershipOrderByWithAggregationInput | Prisma.SchoolMembershipOrderByWithAggregationInput[];
    by: Prisma.SchoolMembershipScalarFieldEnum[] | Prisma.SchoolMembershipScalarFieldEnum;
    having?: Prisma.SchoolMembershipScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SchoolMembershipCountAggregateInputType | true;
    _min?: SchoolMembershipMinAggregateInputType;
    _max?: SchoolMembershipMaxAggregateInputType;
};
export type SchoolMembershipGroupByOutputType = {
    id: string;
    schoolId: string;
    userId: string;
    role: $Enums.MembershipRole;
    status: $Enums.MembershipStatus;
    employeeIdEncrypted: string | null;
    employeeIdHash: string | null;
    invitedBy: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: SchoolMembershipCountAggregateOutputType | null;
    _min: SchoolMembershipMinAggregateOutputType | null;
    _max: SchoolMembershipMaxAggregateOutputType | null;
};
export type GetSchoolMembershipGroupByPayload<T extends SchoolMembershipGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SchoolMembershipGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SchoolMembershipGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SchoolMembershipGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SchoolMembershipGroupByOutputType[P]>;
}>>;
export type SchoolMembershipWhereInput = {
    AND?: Prisma.SchoolMembershipWhereInput | Prisma.SchoolMembershipWhereInput[];
    OR?: Prisma.SchoolMembershipWhereInput[];
    NOT?: Prisma.SchoolMembershipWhereInput | Prisma.SchoolMembershipWhereInput[];
    id?: Prisma.UuidFilter<"SchoolMembership"> | string;
    schoolId?: Prisma.UuidFilter<"SchoolMembership"> | string;
    userId?: Prisma.UuidFilter<"SchoolMembership"> | string;
    role?: Prisma.EnumMembershipRoleFilter<"SchoolMembership"> | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFilter<"SchoolMembership"> | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.StringNullableFilter<"SchoolMembership"> | string | null;
    employeeIdHash?: Prisma.StringNullableFilter<"SchoolMembership"> | string | null;
    invitedBy?: Prisma.UuidNullableFilter<"SchoolMembership"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"SchoolMembership"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SchoolMembership"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    invitedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    parentLinks?: Prisma.ParentStudentListRelationFilter;
    teacherAssignments?: Prisma.TeacherSectionAssignmentListRelationFilter;
};
export type SchoolMembershipOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    employeeIdEncrypted?: Prisma.SortOrderInput | Prisma.SortOrder;
    employeeIdHash?: Prisma.SortOrderInput | Prisma.SortOrder;
    invitedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    school?: Prisma.SchoolOrderByWithRelationInput;
    user?: Prisma.UserOrderByWithRelationInput;
    invitedByUser?: Prisma.UserOrderByWithRelationInput;
    parentLinks?: Prisma.ParentStudentOrderByRelationAggregateInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentOrderByRelationAggregateInput;
};
export type SchoolMembershipWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    schoolId_id?: Prisma.SchoolMembershipSchoolIdIdCompoundUniqueInput;
    schoolId_userId_role?: Prisma.SchoolMembershipSchoolIdUserIdRoleCompoundUniqueInput;
    AND?: Prisma.SchoolMembershipWhereInput | Prisma.SchoolMembershipWhereInput[];
    OR?: Prisma.SchoolMembershipWhereInput[];
    NOT?: Prisma.SchoolMembershipWhereInput | Prisma.SchoolMembershipWhereInput[];
    schoolId?: Prisma.UuidFilter<"SchoolMembership"> | string;
    userId?: Prisma.UuidFilter<"SchoolMembership"> | string;
    role?: Prisma.EnumMembershipRoleFilter<"SchoolMembership"> | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFilter<"SchoolMembership"> | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.StringNullableFilter<"SchoolMembership"> | string | null;
    employeeIdHash?: Prisma.StringNullableFilter<"SchoolMembership"> | string | null;
    invitedBy?: Prisma.UuidNullableFilter<"SchoolMembership"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"SchoolMembership"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SchoolMembership"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    invitedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    parentLinks?: Prisma.ParentStudentListRelationFilter;
    teacherAssignments?: Prisma.TeacherSectionAssignmentListRelationFilter;
}, "id" | "schoolId_id" | "schoolId_userId_role">;
export type SchoolMembershipOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    employeeIdEncrypted?: Prisma.SortOrderInput | Prisma.SortOrder;
    employeeIdHash?: Prisma.SortOrderInput | Prisma.SortOrder;
    invitedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SchoolMembershipCountOrderByAggregateInput;
    _max?: Prisma.SchoolMembershipMaxOrderByAggregateInput;
    _min?: Prisma.SchoolMembershipMinOrderByAggregateInput;
};
export type SchoolMembershipScalarWhereWithAggregatesInput = {
    AND?: Prisma.SchoolMembershipScalarWhereWithAggregatesInput | Prisma.SchoolMembershipScalarWhereWithAggregatesInput[];
    OR?: Prisma.SchoolMembershipScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SchoolMembershipScalarWhereWithAggregatesInput | Prisma.SchoolMembershipScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"SchoolMembership"> | string;
    schoolId?: Prisma.UuidWithAggregatesFilter<"SchoolMembership"> | string;
    userId?: Prisma.UuidWithAggregatesFilter<"SchoolMembership"> | string;
    role?: Prisma.EnumMembershipRoleWithAggregatesFilter<"SchoolMembership"> | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusWithAggregatesFilter<"SchoolMembership"> | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.StringNullableWithAggregatesFilter<"SchoolMembership"> | string | null;
    employeeIdHash?: Prisma.StringNullableWithAggregatesFilter<"SchoolMembership"> | string | null;
    invitedBy?: Prisma.UuidNullableWithAggregatesFilter<"SchoolMembership"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SchoolMembership"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"SchoolMembership"> | Date | string;
};
export type SchoolMembershipCreateInput = {
    id?: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutMembershipsInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    invitedByUser?: Prisma.UserCreateNestedOneWithoutInvitedMembershipsInput;
    parentLinks?: Prisma.ParentStudentCreateNestedManyWithoutParentMembershipInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentCreateNestedManyWithoutTeacherMembershipInput;
};
export type SchoolMembershipUncheckedCreateInput = {
    id?: string;
    schoolId: string;
    userId: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    invitedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedCreateNestedManyWithoutParentMembershipInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedCreateNestedManyWithoutTeacherMembershipInput;
};
export type SchoolMembershipUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutMembershipsNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    invitedByUser?: Prisma.UserUpdateOneWithoutInvitedMembershipsNestedInput;
    parentLinks?: Prisma.ParentStudentUpdateManyWithoutParentMembershipNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUpdateManyWithoutTeacherMembershipNestedInput;
};
export type SchoolMembershipUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    invitedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedUpdateManyWithoutParentMembershipNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutTeacherMembershipNestedInput;
};
export type SchoolMembershipCreateManyInput = {
    id?: string;
    schoolId: string;
    userId: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    invitedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SchoolMembershipUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SchoolMembershipUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    invitedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SchoolMembershipListRelationFilter = {
    every?: Prisma.SchoolMembershipWhereInput;
    some?: Prisma.SchoolMembershipWhereInput;
    none?: Prisma.SchoolMembershipWhereInput;
};
export type SchoolMembershipOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SchoolMembershipSchoolIdIdCompoundUniqueInput = {
    schoolId: string;
    id: string;
};
export type SchoolMembershipSchoolIdUserIdRoleCompoundUniqueInput = {
    schoolId: string;
    userId: string;
    role: $Enums.MembershipRole;
};
export type SchoolMembershipCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    employeeIdEncrypted?: Prisma.SortOrder;
    employeeIdHash?: Prisma.SortOrder;
    invitedBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SchoolMembershipMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    employeeIdEncrypted?: Prisma.SortOrder;
    employeeIdHash?: Prisma.SortOrder;
    invitedBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SchoolMembershipMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    employeeIdEncrypted?: Prisma.SortOrder;
    employeeIdHash?: Prisma.SortOrder;
    invitedBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SchoolMembershipScalarRelationFilter = {
    is?: Prisma.SchoolMembershipWhereInput;
    isNot?: Prisma.SchoolMembershipWhereInput;
};
export type SchoolMembershipCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutSchoolInput, Prisma.SchoolMembershipUncheckedCreateWithoutSchoolInput> | Prisma.SchoolMembershipCreateWithoutSchoolInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutSchoolInput | Prisma.SchoolMembershipCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.SchoolMembershipCreateManySchoolInputEnvelope;
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
};
export type SchoolMembershipUncheckedCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutSchoolInput, Prisma.SchoolMembershipUncheckedCreateWithoutSchoolInput> | Prisma.SchoolMembershipCreateWithoutSchoolInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutSchoolInput | Prisma.SchoolMembershipCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.SchoolMembershipCreateManySchoolInputEnvelope;
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
};
export type SchoolMembershipUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutSchoolInput, Prisma.SchoolMembershipUncheckedCreateWithoutSchoolInput> | Prisma.SchoolMembershipCreateWithoutSchoolInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutSchoolInput | Prisma.SchoolMembershipCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutSchoolInput | Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.SchoolMembershipCreateManySchoolInputEnvelope;
    set?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    disconnect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    delete?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    update?: Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutSchoolInput | Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.SchoolMembershipUpdateManyWithWhereWithoutSchoolInput | Prisma.SchoolMembershipUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.SchoolMembershipScalarWhereInput | Prisma.SchoolMembershipScalarWhereInput[];
};
export type SchoolMembershipUncheckedUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutSchoolInput, Prisma.SchoolMembershipUncheckedCreateWithoutSchoolInput> | Prisma.SchoolMembershipCreateWithoutSchoolInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutSchoolInput | Prisma.SchoolMembershipCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutSchoolInput | Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.SchoolMembershipCreateManySchoolInputEnvelope;
    set?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    disconnect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    delete?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    update?: Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutSchoolInput | Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.SchoolMembershipUpdateManyWithWhereWithoutSchoolInput | Prisma.SchoolMembershipUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.SchoolMembershipScalarWhereInput | Prisma.SchoolMembershipScalarWhereInput[];
};
export type SchoolMembershipCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutUserInput> | Prisma.SchoolMembershipCreateWithoutUserInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutUserInput | Prisma.SchoolMembershipCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SchoolMembershipCreateManyUserInputEnvelope;
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
};
export type SchoolMembershipCreateNestedManyWithoutInvitedByUserInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutInvitedByUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutInvitedByUserInput> | Prisma.SchoolMembershipCreateWithoutInvitedByUserInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutInvitedByUserInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutInvitedByUserInput | Prisma.SchoolMembershipCreateOrConnectWithoutInvitedByUserInput[];
    createMany?: Prisma.SchoolMembershipCreateManyInvitedByUserInputEnvelope;
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
};
export type SchoolMembershipUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutUserInput> | Prisma.SchoolMembershipCreateWithoutUserInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutUserInput | Prisma.SchoolMembershipCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.SchoolMembershipCreateManyUserInputEnvelope;
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
};
export type SchoolMembershipUncheckedCreateNestedManyWithoutInvitedByUserInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutInvitedByUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutInvitedByUserInput> | Prisma.SchoolMembershipCreateWithoutInvitedByUserInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutInvitedByUserInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutInvitedByUserInput | Prisma.SchoolMembershipCreateOrConnectWithoutInvitedByUserInput[];
    createMany?: Prisma.SchoolMembershipCreateManyInvitedByUserInputEnvelope;
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
};
export type SchoolMembershipUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutUserInput> | Prisma.SchoolMembershipCreateWithoutUserInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutUserInput | Prisma.SchoolMembershipCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutUserInput | Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SchoolMembershipCreateManyUserInputEnvelope;
    set?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    disconnect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    delete?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    update?: Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutUserInput | Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SchoolMembershipUpdateManyWithWhereWithoutUserInput | Prisma.SchoolMembershipUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SchoolMembershipScalarWhereInput | Prisma.SchoolMembershipScalarWhereInput[];
};
export type SchoolMembershipUpdateManyWithoutInvitedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutInvitedByUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutInvitedByUserInput> | Prisma.SchoolMembershipCreateWithoutInvitedByUserInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutInvitedByUserInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutInvitedByUserInput | Prisma.SchoolMembershipCreateOrConnectWithoutInvitedByUserInput[];
    upsert?: Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutInvitedByUserInput | Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutInvitedByUserInput[];
    createMany?: Prisma.SchoolMembershipCreateManyInvitedByUserInputEnvelope;
    set?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    disconnect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    delete?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    update?: Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutInvitedByUserInput | Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutInvitedByUserInput[];
    updateMany?: Prisma.SchoolMembershipUpdateManyWithWhereWithoutInvitedByUserInput | Prisma.SchoolMembershipUpdateManyWithWhereWithoutInvitedByUserInput[];
    deleteMany?: Prisma.SchoolMembershipScalarWhereInput | Prisma.SchoolMembershipScalarWhereInput[];
};
export type SchoolMembershipUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutUserInput> | Prisma.SchoolMembershipCreateWithoutUserInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutUserInput | Prisma.SchoolMembershipCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutUserInput | Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.SchoolMembershipCreateManyUserInputEnvelope;
    set?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    disconnect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    delete?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    update?: Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutUserInput | Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.SchoolMembershipUpdateManyWithWhereWithoutUserInput | Prisma.SchoolMembershipUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.SchoolMembershipScalarWhereInput | Prisma.SchoolMembershipScalarWhereInput[];
};
export type SchoolMembershipUncheckedUpdateManyWithoutInvitedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutInvitedByUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutInvitedByUserInput> | Prisma.SchoolMembershipCreateWithoutInvitedByUserInput[] | Prisma.SchoolMembershipUncheckedCreateWithoutInvitedByUserInput[];
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutInvitedByUserInput | Prisma.SchoolMembershipCreateOrConnectWithoutInvitedByUserInput[];
    upsert?: Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutInvitedByUserInput | Prisma.SchoolMembershipUpsertWithWhereUniqueWithoutInvitedByUserInput[];
    createMany?: Prisma.SchoolMembershipCreateManyInvitedByUserInputEnvelope;
    set?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    disconnect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    delete?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    connect?: Prisma.SchoolMembershipWhereUniqueInput | Prisma.SchoolMembershipWhereUniqueInput[];
    update?: Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutInvitedByUserInput | Prisma.SchoolMembershipUpdateWithWhereUniqueWithoutInvitedByUserInput[];
    updateMany?: Prisma.SchoolMembershipUpdateManyWithWhereWithoutInvitedByUserInput | Prisma.SchoolMembershipUpdateManyWithWhereWithoutInvitedByUserInput[];
    deleteMany?: Prisma.SchoolMembershipScalarWhereInput | Prisma.SchoolMembershipScalarWhereInput[];
};
export type EnumMembershipRoleFieldUpdateOperationsInput = {
    set?: $Enums.MembershipRole;
};
export type EnumMembershipStatusFieldUpdateOperationsInput = {
    set?: $Enums.MembershipStatus;
};
export type SchoolMembershipCreateNestedOneWithoutParentLinksInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutParentLinksInput, Prisma.SchoolMembershipUncheckedCreateWithoutParentLinksInput>;
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutParentLinksInput;
    connect?: Prisma.SchoolMembershipWhereUniqueInput;
};
export type SchoolMembershipUpdateOneRequiredWithoutParentLinksNestedInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutParentLinksInput, Prisma.SchoolMembershipUncheckedCreateWithoutParentLinksInput>;
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutParentLinksInput;
    upsert?: Prisma.SchoolMembershipUpsertWithoutParentLinksInput;
    connect?: Prisma.SchoolMembershipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SchoolMembershipUpdateToOneWithWhereWithoutParentLinksInput, Prisma.SchoolMembershipUpdateWithoutParentLinksInput>, Prisma.SchoolMembershipUncheckedUpdateWithoutParentLinksInput>;
};
export type SchoolMembershipCreateNestedOneWithoutTeacherAssignmentsInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutTeacherAssignmentsInput, Prisma.SchoolMembershipUncheckedCreateWithoutTeacherAssignmentsInput>;
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutTeacherAssignmentsInput;
    connect?: Prisma.SchoolMembershipWhereUniqueInput;
};
export type SchoolMembershipUpdateOneRequiredWithoutTeacherAssignmentsNestedInput = {
    create?: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutTeacherAssignmentsInput, Prisma.SchoolMembershipUncheckedCreateWithoutTeacherAssignmentsInput>;
    connectOrCreate?: Prisma.SchoolMembershipCreateOrConnectWithoutTeacherAssignmentsInput;
    upsert?: Prisma.SchoolMembershipUpsertWithoutTeacherAssignmentsInput;
    connect?: Prisma.SchoolMembershipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SchoolMembershipUpdateToOneWithWhereWithoutTeacherAssignmentsInput, Prisma.SchoolMembershipUpdateWithoutTeacherAssignmentsInput>, Prisma.SchoolMembershipUncheckedUpdateWithoutTeacherAssignmentsInput>;
};
export type SchoolMembershipCreateWithoutSchoolInput = {
    id?: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    invitedByUser?: Prisma.UserCreateNestedOneWithoutInvitedMembershipsInput;
    parentLinks?: Prisma.ParentStudentCreateNestedManyWithoutParentMembershipInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentCreateNestedManyWithoutTeacherMembershipInput;
};
export type SchoolMembershipUncheckedCreateWithoutSchoolInput = {
    id?: string;
    userId: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    invitedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedCreateNestedManyWithoutParentMembershipInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedCreateNestedManyWithoutTeacherMembershipInput;
};
export type SchoolMembershipCreateOrConnectWithoutSchoolInput = {
    where: Prisma.SchoolMembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutSchoolInput, Prisma.SchoolMembershipUncheckedCreateWithoutSchoolInput>;
};
export type SchoolMembershipCreateManySchoolInputEnvelope = {
    data: Prisma.SchoolMembershipCreateManySchoolInput | Prisma.SchoolMembershipCreateManySchoolInput[];
    skipDuplicates?: boolean;
};
export type SchoolMembershipUpsertWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.SchoolMembershipWhereUniqueInput;
    update: Prisma.XOR<Prisma.SchoolMembershipUpdateWithoutSchoolInput, Prisma.SchoolMembershipUncheckedUpdateWithoutSchoolInput>;
    create: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutSchoolInput, Prisma.SchoolMembershipUncheckedCreateWithoutSchoolInput>;
};
export type SchoolMembershipUpdateWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.SchoolMembershipWhereUniqueInput;
    data: Prisma.XOR<Prisma.SchoolMembershipUpdateWithoutSchoolInput, Prisma.SchoolMembershipUncheckedUpdateWithoutSchoolInput>;
};
export type SchoolMembershipUpdateManyWithWhereWithoutSchoolInput = {
    where: Prisma.SchoolMembershipScalarWhereInput;
    data: Prisma.XOR<Prisma.SchoolMembershipUpdateManyMutationInput, Prisma.SchoolMembershipUncheckedUpdateManyWithoutSchoolInput>;
};
export type SchoolMembershipScalarWhereInput = {
    AND?: Prisma.SchoolMembershipScalarWhereInput | Prisma.SchoolMembershipScalarWhereInput[];
    OR?: Prisma.SchoolMembershipScalarWhereInput[];
    NOT?: Prisma.SchoolMembershipScalarWhereInput | Prisma.SchoolMembershipScalarWhereInput[];
    id?: Prisma.UuidFilter<"SchoolMembership"> | string;
    schoolId?: Prisma.UuidFilter<"SchoolMembership"> | string;
    userId?: Prisma.UuidFilter<"SchoolMembership"> | string;
    role?: Prisma.EnumMembershipRoleFilter<"SchoolMembership"> | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFilter<"SchoolMembership"> | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.StringNullableFilter<"SchoolMembership"> | string | null;
    employeeIdHash?: Prisma.StringNullableFilter<"SchoolMembership"> | string | null;
    invitedBy?: Prisma.UuidNullableFilter<"SchoolMembership"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"SchoolMembership"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SchoolMembership"> | Date | string;
};
export type SchoolMembershipCreateWithoutUserInput = {
    id?: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutMembershipsInput;
    invitedByUser?: Prisma.UserCreateNestedOneWithoutInvitedMembershipsInput;
    parentLinks?: Prisma.ParentStudentCreateNestedManyWithoutParentMembershipInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentCreateNestedManyWithoutTeacherMembershipInput;
};
export type SchoolMembershipUncheckedCreateWithoutUserInput = {
    id?: string;
    schoolId: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    invitedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedCreateNestedManyWithoutParentMembershipInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedCreateNestedManyWithoutTeacherMembershipInput;
};
export type SchoolMembershipCreateOrConnectWithoutUserInput = {
    where: Prisma.SchoolMembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutUserInput>;
};
export type SchoolMembershipCreateManyUserInputEnvelope = {
    data: Prisma.SchoolMembershipCreateManyUserInput | Prisma.SchoolMembershipCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type SchoolMembershipCreateWithoutInvitedByUserInput = {
    id?: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutMembershipsInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    parentLinks?: Prisma.ParentStudentCreateNestedManyWithoutParentMembershipInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentCreateNestedManyWithoutTeacherMembershipInput;
};
export type SchoolMembershipUncheckedCreateWithoutInvitedByUserInput = {
    id?: string;
    schoolId: string;
    userId: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedCreateNestedManyWithoutParentMembershipInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedCreateNestedManyWithoutTeacherMembershipInput;
};
export type SchoolMembershipCreateOrConnectWithoutInvitedByUserInput = {
    where: Prisma.SchoolMembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutInvitedByUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutInvitedByUserInput>;
};
export type SchoolMembershipCreateManyInvitedByUserInputEnvelope = {
    data: Prisma.SchoolMembershipCreateManyInvitedByUserInput | Prisma.SchoolMembershipCreateManyInvitedByUserInput[];
    skipDuplicates?: boolean;
};
export type SchoolMembershipUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.SchoolMembershipWhereUniqueInput;
    update: Prisma.XOR<Prisma.SchoolMembershipUpdateWithoutUserInput, Prisma.SchoolMembershipUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutUserInput>;
};
export type SchoolMembershipUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.SchoolMembershipWhereUniqueInput;
    data: Prisma.XOR<Prisma.SchoolMembershipUpdateWithoutUserInput, Prisma.SchoolMembershipUncheckedUpdateWithoutUserInput>;
};
export type SchoolMembershipUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.SchoolMembershipScalarWhereInput;
    data: Prisma.XOR<Prisma.SchoolMembershipUpdateManyMutationInput, Prisma.SchoolMembershipUncheckedUpdateManyWithoutUserInput>;
};
export type SchoolMembershipUpsertWithWhereUniqueWithoutInvitedByUserInput = {
    where: Prisma.SchoolMembershipWhereUniqueInput;
    update: Prisma.XOR<Prisma.SchoolMembershipUpdateWithoutInvitedByUserInput, Prisma.SchoolMembershipUncheckedUpdateWithoutInvitedByUserInput>;
    create: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutInvitedByUserInput, Prisma.SchoolMembershipUncheckedCreateWithoutInvitedByUserInput>;
};
export type SchoolMembershipUpdateWithWhereUniqueWithoutInvitedByUserInput = {
    where: Prisma.SchoolMembershipWhereUniqueInput;
    data: Prisma.XOR<Prisma.SchoolMembershipUpdateWithoutInvitedByUserInput, Prisma.SchoolMembershipUncheckedUpdateWithoutInvitedByUserInput>;
};
export type SchoolMembershipUpdateManyWithWhereWithoutInvitedByUserInput = {
    where: Prisma.SchoolMembershipScalarWhereInput;
    data: Prisma.XOR<Prisma.SchoolMembershipUpdateManyMutationInput, Prisma.SchoolMembershipUncheckedUpdateManyWithoutInvitedByUserInput>;
};
export type SchoolMembershipCreateWithoutParentLinksInput = {
    id?: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutMembershipsInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    invitedByUser?: Prisma.UserCreateNestedOneWithoutInvitedMembershipsInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentCreateNestedManyWithoutTeacherMembershipInput;
};
export type SchoolMembershipUncheckedCreateWithoutParentLinksInput = {
    id?: string;
    schoolId: string;
    userId: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    invitedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedCreateNestedManyWithoutTeacherMembershipInput;
};
export type SchoolMembershipCreateOrConnectWithoutParentLinksInput = {
    where: Prisma.SchoolMembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutParentLinksInput, Prisma.SchoolMembershipUncheckedCreateWithoutParentLinksInput>;
};
export type SchoolMembershipUpsertWithoutParentLinksInput = {
    update: Prisma.XOR<Prisma.SchoolMembershipUpdateWithoutParentLinksInput, Prisma.SchoolMembershipUncheckedUpdateWithoutParentLinksInput>;
    create: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutParentLinksInput, Prisma.SchoolMembershipUncheckedCreateWithoutParentLinksInput>;
    where?: Prisma.SchoolMembershipWhereInput;
};
export type SchoolMembershipUpdateToOneWithWhereWithoutParentLinksInput = {
    where?: Prisma.SchoolMembershipWhereInput;
    data: Prisma.XOR<Prisma.SchoolMembershipUpdateWithoutParentLinksInput, Prisma.SchoolMembershipUncheckedUpdateWithoutParentLinksInput>;
};
export type SchoolMembershipUpdateWithoutParentLinksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutMembershipsNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    invitedByUser?: Prisma.UserUpdateOneWithoutInvitedMembershipsNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUpdateManyWithoutTeacherMembershipNestedInput;
};
export type SchoolMembershipUncheckedUpdateWithoutParentLinksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    invitedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutTeacherMembershipNestedInput;
};
export type SchoolMembershipCreateWithoutTeacherAssignmentsInput = {
    id?: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutMembershipsInput;
    user: Prisma.UserCreateNestedOneWithoutMembershipsInput;
    invitedByUser?: Prisma.UserCreateNestedOneWithoutInvitedMembershipsInput;
    parentLinks?: Prisma.ParentStudentCreateNestedManyWithoutParentMembershipInput;
};
export type SchoolMembershipUncheckedCreateWithoutTeacherAssignmentsInput = {
    id?: string;
    schoolId: string;
    userId: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    invitedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedCreateNestedManyWithoutParentMembershipInput;
};
export type SchoolMembershipCreateOrConnectWithoutTeacherAssignmentsInput = {
    where: Prisma.SchoolMembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutTeacherAssignmentsInput, Prisma.SchoolMembershipUncheckedCreateWithoutTeacherAssignmentsInput>;
};
export type SchoolMembershipUpsertWithoutTeacherAssignmentsInput = {
    update: Prisma.XOR<Prisma.SchoolMembershipUpdateWithoutTeacherAssignmentsInput, Prisma.SchoolMembershipUncheckedUpdateWithoutTeacherAssignmentsInput>;
    create: Prisma.XOR<Prisma.SchoolMembershipCreateWithoutTeacherAssignmentsInput, Prisma.SchoolMembershipUncheckedCreateWithoutTeacherAssignmentsInput>;
    where?: Prisma.SchoolMembershipWhereInput;
};
export type SchoolMembershipUpdateToOneWithWhereWithoutTeacherAssignmentsInput = {
    where?: Prisma.SchoolMembershipWhereInput;
    data: Prisma.XOR<Prisma.SchoolMembershipUpdateWithoutTeacherAssignmentsInput, Prisma.SchoolMembershipUncheckedUpdateWithoutTeacherAssignmentsInput>;
};
export type SchoolMembershipUpdateWithoutTeacherAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutMembershipsNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    invitedByUser?: Prisma.UserUpdateOneWithoutInvitedMembershipsNestedInput;
    parentLinks?: Prisma.ParentStudentUpdateManyWithoutParentMembershipNestedInput;
};
export type SchoolMembershipUncheckedUpdateWithoutTeacherAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    invitedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedUpdateManyWithoutParentMembershipNestedInput;
};
export type SchoolMembershipCreateManySchoolInput = {
    id?: string;
    userId: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    invitedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SchoolMembershipUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    invitedByUser?: Prisma.UserUpdateOneWithoutInvitedMembershipsNestedInput;
    parentLinks?: Prisma.ParentStudentUpdateManyWithoutParentMembershipNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUpdateManyWithoutTeacherMembershipNestedInput;
};
export type SchoolMembershipUncheckedUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    invitedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedUpdateManyWithoutParentMembershipNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutTeacherMembershipNestedInput;
};
export type SchoolMembershipUncheckedUpdateManyWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    invitedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SchoolMembershipCreateManyUserInput = {
    id?: string;
    schoolId: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    invitedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SchoolMembershipCreateManyInvitedByUserInput = {
    id?: string;
    schoolId: string;
    userId: string;
    role: $Enums.MembershipRole;
    status?: $Enums.MembershipStatus;
    employeeIdEncrypted?: string | null;
    employeeIdHash?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SchoolMembershipUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutMembershipsNestedInput;
    invitedByUser?: Prisma.UserUpdateOneWithoutInvitedMembershipsNestedInput;
    parentLinks?: Prisma.ParentStudentUpdateManyWithoutParentMembershipNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUpdateManyWithoutTeacherMembershipNestedInput;
};
export type SchoolMembershipUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    invitedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedUpdateManyWithoutParentMembershipNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutTeacherMembershipNestedInput;
};
export type SchoolMembershipUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    invitedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SchoolMembershipUpdateWithoutInvitedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutMembershipsNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutMembershipsNestedInput;
    parentLinks?: Prisma.ParentStudentUpdateManyWithoutParentMembershipNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUpdateManyWithoutTeacherMembershipNestedInput;
};
export type SchoolMembershipUncheckedUpdateWithoutInvitedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedUpdateManyWithoutParentMembershipNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutTeacherMembershipNestedInput;
};
export type SchoolMembershipUncheckedUpdateManyWithoutInvitedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumMembershipRoleFieldUpdateOperationsInput | $Enums.MembershipRole;
    status?: Prisma.EnumMembershipStatusFieldUpdateOperationsInput | $Enums.MembershipStatus;
    employeeIdEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    employeeIdHash?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SchoolMembershipCountOutputType = {
    parentLinks: number;
    teacherAssignments: number;
};
export type SchoolMembershipCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    parentLinks?: boolean | SchoolMembershipCountOutputTypeCountParentLinksArgs;
    teacherAssignments?: boolean | SchoolMembershipCountOutputTypeCountTeacherAssignmentsArgs;
};
export type SchoolMembershipCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipCountOutputTypeSelect<ExtArgs> | null;
};
export type SchoolMembershipCountOutputTypeCountParentLinksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParentStudentWhereInput;
};
export type SchoolMembershipCountOutputTypeCountTeacherAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeacherSectionAssignmentWhereInput;
};
export type SchoolMembershipSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    userId?: boolean;
    role?: boolean;
    status?: boolean;
    employeeIdEncrypted?: boolean;
    employeeIdHash?: boolean;
    invitedBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    invitedByUser?: boolean | Prisma.SchoolMembership$invitedByUserArgs<ExtArgs>;
    parentLinks?: boolean | Prisma.SchoolMembership$parentLinksArgs<ExtArgs>;
    teacherAssignments?: boolean | Prisma.SchoolMembership$teacherAssignmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.SchoolMembershipCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["schoolMembership"]>;
export type SchoolMembershipSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    userId?: boolean;
    role?: boolean;
    status?: boolean;
    employeeIdEncrypted?: boolean;
    employeeIdHash?: boolean;
    invitedBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    invitedByUser?: boolean | Prisma.SchoolMembership$invitedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["schoolMembership"]>;
export type SchoolMembershipSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    userId?: boolean;
    role?: boolean;
    status?: boolean;
    employeeIdEncrypted?: boolean;
    employeeIdHash?: boolean;
    invitedBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    invitedByUser?: boolean | Prisma.SchoolMembership$invitedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["schoolMembership"]>;
export type SchoolMembershipSelectScalar = {
    id?: boolean;
    schoolId?: boolean;
    userId?: boolean;
    role?: boolean;
    status?: boolean;
    employeeIdEncrypted?: boolean;
    employeeIdHash?: boolean;
    invitedBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SchoolMembershipOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "schoolId" | "userId" | "role" | "status" | "employeeIdEncrypted" | "employeeIdHash" | "invitedBy" | "createdAt" | "updatedAt", ExtArgs["result"]["schoolMembership"]>;
export type SchoolMembershipInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    invitedByUser?: boolean | Prisma.SchoolMembership$invitedByUserArgs<ExtArgs>;
    parentLinks?: boolean | Prisma.SchoolMembership$parentLinksArgs<ExtArgs>;
    teacherAssignments?: boolean | Prisma.SchoolMembership$teacherAssignmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.SchoolMembershipCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SchoolMembershipIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    invitedByUser?: boolean | Prisma.SchoolMembership$invitedByUserArgs<ExtArgs>;
};
export type SchoolMembershipIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    invitedByUser?: boolean | Prisma.SchoolMembership$invitedByUserArgs<ExtArgs>;
};
export type $SchoolMembershipPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SchoolMembership";
    objects: {
        school: Prisma.$SchoolPayload<ExtArgs>;
        user: Prisma.$UserPayload<ExtArgs>;
        invitedByUser: Prisma.$UserPayload<ExtArgs> | null;
        parentLinks: Prisma.$ParentStudentPayload<ExtArgs>[];
        teacherAssignments: Prisma.$TeacherSectionAssignmentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        schoolId: string;
        userId: string;
        role: $Enums.MembershipRole;
        status: $Enums.MembershipStatus;
        employeeIdEncrypted: string | null;
        employeeIdHash: string | null;
        invitedBy: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["schoolMembership"]>;
    composites: {};
};
export type SchoolMembershipGetPayload<S extends boolean | null | undefined | SchoolMembershipDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload, S>;
export type SchoolMembershipCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SchoolMembershipFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SchoolMembershipCountAggregateInputType | true;
};
export interface SchoolMembershipDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SchoolMembership'];
        meta: {
            name: 'SchoolMembership';
        };
    };
    findUnique<T extends SchoolMembershipFindUniqueArgs>(args: Prisma.SelectSubset<T, SchoolMembershipFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SchoolMembershipClient<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SchoolMembershipFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SchoolMembershipFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SchoolMembershipClient<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SchoolMembershipFindFirstArgs>(args?: Prisma.SelectSubset<T, SchoolMembershipFindFirstArgs<ExtArgs>>): Prisma.Prisma__SchoolMembershipClient<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SchoolMembershipFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SchoolMembershipFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SchoolMembershipClient<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SchoolMembershipFindManyArgs>(args?: Prisma.SelectSubset<T, SchoolMembershipFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SchoolMembershipCreateArgs>(args: Prisma.SelectSubset<T, SchoolMembershipCreateArgs<ExtArgs>>): Prisma.Prisma__SchoolMembershipClient<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SchoolMembershipCreateManyArgs>(args?: Prisma.SelectSubset<T, SchoolMembershipCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SchoolMembershipCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SchoolMembershipCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SchoolMembershipDeleteArgs>(args: Prisma.SelectSubset<T, SchoolMembershipDeleteArgs<ExtArgs>>): Prisma.Prisma__SchoolMembershipClient<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SchoolMembershipUpdateArgs>(args: Prisma.SelectSubset<T, SchoolMembershipUpdateArgs<ExtArgs>>): Prisma.Prisma__SchoolMembershipClient<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SchoolMembershipDeleteManyArgs>(args?: Prisma.SelectSubset<T, SchoolMembershipDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SchoolMembershipUpdateManyArgs>(args: Prisma.SelectSubset<T, SchoolMembershipUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SchoolMembershipUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SchoolMembershipUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SchoolMembershipUpsertArgs>(args: Prisma.SelectSubset<T, SchoolMembershipUpsertArgs<ExtArgs>>): Prisma.Prisma__SchoolMembershipClient<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SchoolMembershipCountArgs>(args?: Prisma.Subset<T, SchoolMembershipCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SchoolMembershipCountAggregateOutputType> : number>;
    aggregate<T extends SchoolMembershipAggregateArgs>(args: Prisma.Subset<T, SchoolMembershipAggregateArgs>): Prisma.PrismaPromise<GetSchoolMembershipAggregateType<T>>;
    groupBy<T extends SchoolMembershipGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SchoolMembershipGroupByArgs['orderBy'];
    } : {
        orderBy?: SchoolMembershipGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SchoolMembershipGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSchoolMembershipGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SchoolMembershipFieldRefs;
}
export interface Prisma__SchoolMembershipClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    school<T extends Prisma.SchoolDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolDefaultArgs<ExtArgs>>): Prisma.Prisma__SchoolClient<runtime.Types.Result.GetResult<Prisma.$SchoolPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    invitedByUser<T extends Prisma.SchoolMembership$invitedByUserArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolMembership$invitedByUserArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    parentLinks<T extends Prisma.SchoolMembership$parentLinksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolMembership$parentLinksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    teacherAssignments<T extends Prisma.SchoolMembership$teacherAssignmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolMembership$teacherAssignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SchoolMembershipFieldRefs {
    readonly id: Prisma.FieldRef<"SchoolMembership", 'String'>;
    readonly schoolId: Prisma.FieldRef<"SchoolMembership", 'String'>;
    readonly userId: Prisma.FieldRef<"SchoolMembership", 'String'>;
    readonly role: Prisma.FieldRef<"SchoolMembership", 'MembershipRole'>;
    readonly status: Prisma.FieldRef<"SchoolMembership", 'MembershipStatus'>;
    readonly employeeIdEncrypted: Prisma.FieldRef<"SchoolMembership", 'String'>;
    readonly employeeIdHash: Prisma.FieldRef<"SchoolMembership", 'String'>;
    readonly invitedBy: Prisma.FieldRef<"SchoolMembership", 'String'>;
    readonly createdAt: Prisma.FieldRef<"SchoolMembership", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"SchoolMembership", 'DateTime'>;
}
export type SchoolMembershipFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipSelect<ExtArgs> | null;
    omit?: Prisma.SchoolMembershipOmit<ExtArgs> | null;
    include?: Prisma.SchoolMembershipInclude<ExtArgs> | null;
    where: Prisma.SchoolMembershipWhereUniqueInput;
};
export type SchoolMembershipFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipSelect<ExtArgs> | null;
    omit?: Prisma.SchoolMembershipOmit<ExtArgs> | null;
    include?: Prisma.SchoolMembershipInclude<ExtArgs> | null;
    where: Prisma.SchoolMembershipWhereUniqueInput;
};
export type SchoolMembershipFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SchoolMembershipFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SchoolMembershipFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SchoolMembershipCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipSelect<ExtArgs> | null;
    omit?: Prisma.SchoolMembershipOmit<ExtArgs> | null;
    include?: Prisma.SchoolMembershipInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SchoolMembershipCreateInput, Prisma.SchoolMembershipUncheckedCreateInput>;
};
export type SchoolMembershipCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SchoolMembershipCreateManyInput | Prisma.SchoolMembershipCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SchoolMembershipCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SchoolMembershipOmit<ExtArgs> | null;
    data: Prisma.SchoolMembershipCreateManyInput | Prisma.SchoolMembershipCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SchoolMembershipIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SchoolMembershipUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipSelect<ExtArgs> | null;
    omit?: Prisma.SchoolMembershipOmit<ExtArgs> | null;
    include?: Prisma.SchoolMembershipInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SchoolMembershipUpdateInput, Prisma.SchoolMembershipUncheckedUpdateInput>;
    where: Prisma.SchoolMembershipWhereUniqueInput;
};
export type SchoolMembershipUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SchoolMembershipUpdateManyMutationInput, Prisma.SchoolMembershipUncheckedUpdateManyInput>;
    where?: Prisma.SchoolMembershipWhereInput;
    limit?: number;
};
export type SchoolMembershipUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SchoolMembershipOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SchoolMembershipUpdateManyMutationInput, Prisma.SchoolMembershipUncheckedUpdateManyInput>;
    where?: Prisma.SchoolMembershipWhereInput;
    limit?: number;
    include?: Prisma.SchoolMembershipIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SchoolMembershipUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipSelect<ExtArgs> | null;
    omit?: Prisma.SchoolMembershipOmit<ExtArgs> | null;
    include?: Prisma.SchoolMembershipInclude<ExtArgs> | null;
    where: Prisma.SchoolMembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.SchoolMembershipCreateInput, Prisma.SchoolMembershipUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SchoolMembershipUpdateInput, Prisma.SchoolMembershipUncheckedUpdateInput>;
};
export type SchoolMembershipDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipSelect<ExtArgs> | null;
    omit?: Prisma.SchoolMembershipOmit<ExtArgs> | null;
    include?: Prisma.SchoolMembershipInclude<ExtArgs> | null;
    where: Prisma.SchoolMembershipWhereUniqueInput;
};
export type SchoolMembershipDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SchoolMembershipWhereInput;
    limit?: number;
};
export type SchoolMembership$invitedByUserArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type SchoolMembership$parentLinksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParentStudentSelect<ExtArgs> | null;
    omit?: Prisma.ParentStudentOmit<ExtArgs> | null;
    include?: Prisma.ParentStudentInclude<ExtArgs> | null;
    where?: Prisma.ParentStudentWhereInput;
    orderBy?: Prisma.ParentStudentOrderByWithRelationInput | Prisma.ParentStudentOrderByWithRelationInput[];
    cursor?: Prisma.ParentStudentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ParentStudentScalarFieldEnum | Prisma.ParentStudentScalarFieldEnum[];
};
export type SchoolMembership$teacherAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TeacherSectionAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.TeacherSectionAssignmentOmit<ExtArgs> | null;
    include?: Prisma.TeacherSectionAssignmentInclude<ExtArgs> | null;
    where?: Prisma.TeacherSectionAssignmentWhereInput;
    orderBy?: Prisma.TeacherSectionAssignmentOrderByWithRelationInput | Prisma.TeacherSectionAssignmentOrderByWithRelationInput[];
    cursor?: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TeacherSectionAssignmentScalarFieldEnum | Prisma.TeacherSectionAssignmentScalarFieldEnum[];
};
export type SchoolMembershipDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SchoolMembershipSelect<ExtArgs> | null;
    omit?: Prisma.SchoolMembershipOmit<ExtArgs> | null;
    include?: Prisma.SchoolMembershipInclude<ExtArgs> | null;
};
