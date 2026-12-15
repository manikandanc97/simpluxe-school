import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ParentStudentModel = runtime.Types.Result.DefaultSelection<Prisma.$ParentStudentPayload>;
export type AggregateParentStudent = {
    _count: ParentStudentCountAggregateOutputType | null;
    _min: ParentStudentMinAggregateOutputType | null;
    _max: ParentStudentMaxAggregateOutputType | null;
};
export type ParentStudentMinAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    parentMembershipId: string | null;
    studentId: string | null;
    relationship: $Enums.ParentRelationship | null;
    isPrimary: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ParentStudentMaxAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    parentMembershipId: string | null;
    studentId: string | null;
    relationship: $Enums.ParentRelationship | null;
    isPrimary: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ParentStudentCountAggregateOutputType = {
    id: number;
    schoolId: number;
    parentMembershipId: number;
    studentId: number;
    relationship: number;
    isPrimary: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type ParentStudentMinAggregateInputType = {
    id?: true;
    schoolId?: true;
    parentMembershipId?: true;
    studentId?: true;
    relationship?: true;
    isPrimary?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ParentStudentMaxAggregateInputType = {
    id?: true;
    schoolId?: true;
    parentMembershipId?: true;
    studentId?: true;
    relationship?: true;
    isPrimary?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ParentStudentCountAggregateInputType = {
    id?: true;
    schoolId?: true;
    parentMembershipId?: true;
    studentId?: true;
    relationship?: true;
    isPrimary?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type ParentStudentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParentStudentWhereInput;
    orderBy?: Prisma.ParentStudentOrderByWithRelationInput | Prisma.ParentStudentOrderByWithRelationInput[];
    cursor?: Prisma.ParentStudentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ParentStudentCountAggregateInputType;
    _min?: ParentStudentMinAggregateInputType;
    _max?: ParentStudentMaxAggregateInputType;
};
export type GetParentStudentAggregateType<T extends ParentStudentAggregateArgs> = {
    [P in keyof T & keyof AggregateParentStudent]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateParentStudent[P]> : Prisma.GetScalarType<T[P], AggregateParentStudent[P]>;
};
export type ParentStudentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParentStudentWhereInput;
    orderBy?: Prisma.ParentStudentOrderByWithAggregationInput | Prisma.ParentStudentOrderByWithAggregationInput[];
    by: Prisma.ParentStudentScalarFieldEnum[] | Prisma.ParentStudentScalarFieldEnum;
    having?: Prisma.ParentStudentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ParentStudentCountAggregateInputType | true;
    _min?: ParentStudentMinAggregateInputType;
    _max?: ParentStudentMaxAggregateInputType;
};
export type ParentStudentGroupByOutputType = {
    id: string;
    schoolId: string;
    parentMembershipId: string;
    studentId: string;
    relationship: $Enums.ParentRelationship;
    isPrimary: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: ParentStudentCountAggregateOutputType | null;
    _min: ParentStudentMinAggregateOutputType | null;
    _max: ParentStudentMaxAggregateOutputType | null;
};
export type GetParentStudentGroupByPayload<T extends ParentStudentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ParentStudentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ParentStudentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ParentStudentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ParentStudentGroupByOutputType[P]>;
}>>;
export type ParentStudentWhereInput = {
    AND?: Prisma.ParentStudentWhereInput | Prisma.ParentStudentWhereInput[];
    OR?: Prisma.ParentStudentWhereInput[];
    NOT?: Prisma.ParentStudentWhereInput | Prisma.ParentStudentWhereInput[];
    id?: Prisma.UuidFilter<"ParentStudent"> | string;
    schoolId?: Prisma.UuidFilter<"ParentStudent"> | string;
    parentMembershipId?: Prisma.UuidFilter<"ParentStudent"> | string;
    studentId?: Prisma.UuidFilter<"ParentStudent"> | string;
    relationship?: Prisma.EnumParentRelationshipFilter<"ParentStudent"> | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFilter<"ParentStudent"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"ParentStudent"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ParentStudent"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    parentMembership?: Prisma.XOR<Prisma.SchoolMembershipScalarRelationFilter, Prisma.SchoolMembershipWhereInput>;
    student?: Prisma.XOR<Prisma.StudentScalarRelationFilter, Prisma.StudentWhereInput>;
};
export type ParentStudentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    parentMembershipId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    relationship?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    school?: Prisma.SchoolOrderByWithRelationInput;
    parentMembership?: Prisma.SchoolMembershipOrderByWithRelationInput;
    student?: Prisma.StudentOrderByWithRelationInput;
};
export type ParentStudentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    schoolId_parentMembershipId_studentId?: Prisma.ParentStudentSchoolIdParentMembershipIdStudentIdCompoundUniqueInput;
    AND?: Prisma.ParentStudentWhereInput | Prisma.ParentStudentWhereInput[];
    OR?: Prisma.ParentStudentWhereInput[];
    NOT?: Prisma.ParentStudentWhereInput | Prisma.ParentStudentWhereInput[];
    schoolId?: Prisma.UuidFilter<"ParentStudent"> | string;
    parentMembershipId?: Prisma.UuidFilter<"ParentStudent"> | string;
    studentId?: Prisma.UuidFilter<"ParentStudent"> | string;
    relationship?: Prisma.EnumParentRelationshipFilter<"ParentStudent"> | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFilter<"ParentStudent"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"ParentStudent"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ParentStudent"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    parentMembership?: Prisma.XOR<Prisma.SchoolMembershipScalarRelationFilter, Prisma.SchoolMembershipWhereInput>;
    student?: Prisma.XOR<Prisma.StudentScalarRelationFilter, Prisma.StudentWhereInput>;
}, "id" | "schoolId_parentMembershipId_studentId">;
export type ParentStudentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    parentMembershipId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    relationship?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ParentStudentCountOrderByAggregateInput;
    _max?: Prisma.ParentStudentMaxOrderByAggregateInput;
    _min?: Prisma.ParentStudentMinOrderByAggregateInput;
};
export type ParentStudentScalarWhereWithAggregatesInput = {
    AND?: Prisma.ParentStudentScalarWhereWithAggregatesInput | Prisma.ParentStudentScalarWhereWithAggregatesInput[];
    OR?: Prisma.ParentStudentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ParentStudentScalarWhereWithAggregatesInput | Prisma.ParentStudentScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ParentStudent"> | string;
    schoolId?: Prisma.UuidWithAggregatesFilter<"ParentStudent"> | string;
    parentMembershipId?: Prisma.UuidWithAggregatesFilter<"ParentStudent"> | string;
    studentId?: Prisma.UuidWithAggregatesFilter<"ParentStudent"> | string;
    relationship?: Prisma.EnumParentRelationshipWithAggregatesFilter<"ParentStudent"> | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolWithAggregatesFilter<"ParentStudent"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ParentStudent"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ParentStudent"> | Date | string;
};
export type ParentStudentCreateInput = {
    id?: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutParentStudentsInput;
    parentMembership: Prisma.SchoolMembershipCreateNestedOneWithoutParentLinksInput;
    student: Prisma.StudentCreateNestedOneWithoutParentLinksInput;
};
export type ParentStudentUncheckedCreateInput = {
    id?: string;
    schoolId: string;
    parentMembershipId: string;
    studentId: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ParentStudentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutParentStudentsNestedInput;
    parentMembership?: Prisma.SchoolMembershipUpdateOneRequiredWithoutParentLinksNestedInput;
    student?: Prisma.StudentUpdateOneRequiredWithoutParentLinksNestedInput;
};
export type ParentStudentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    parentMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ParentStudentCreateManyInput = {
    id?: string;
    schoolId: string;
    parentMembershipId: string;
    studentId: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ParentStudentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ParentStudentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    parentMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ParentStudentListRelationFilter = {
    every?: Prisma.ParentStudentWhereInput;
    some?: Prisma.ParentStudentWhereInput;
    none?: Prisma.ParentStudentWhereInput;
};
export type ParentStudentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ParentStudentSchoolIdParentMembershipIdStudentIdCompoundUniqueInput = {
    schoolId: string;
    parentMembershipId: string;
    studentId: string;
};
export type ParentStudentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    parentMembershipId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    relationship?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ParentStudentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    parentMembershipId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    relationship?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ParentStudentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    parentMembershipId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    relationship?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ParentStudentCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutSchoolInput, Prisma.ParentStudentUncheckedCreateWithoutSchoolInput> | Prisma.ParentStudentCreateWithoutSchoolInput[] | Prisma.ParentStudentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutSchoolInput | Prisma.ParentStudentCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.ParentStudentCreateManySchoolInputEnvelope;
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
};
export type ParentStudentUncheckedCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutSchoolInput, Prisma.ParentStudentUncheckedCreateWithoutSchoolInput> | Prisma.ParentStudentCreateWithoutSchoolInput[] | Prisma.ParentStudentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutSchoolInput | Prisma.ParentStudentCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.ParentStudentCreateManySchoolInputEnvelope;
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
};
export type ParentStudentUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutSchoolInput, Prisma.ParentStudentUncheckedCreateWithoutSchoolInput> | Prisma.ParentStudentCreateWithoutSchoolInput[] | Prisma.ParentStudentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutSchoolInput | Prisma.ParentStudentCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.ParentStudentUpsertWithWhereUniqueWithoutSchoolInput | Prisma.ParentStudentUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.ParentStudentCreateManySchoolInputEnvelope;
    set?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    disconnect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    delete?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    update?: Prisma.ParentStudentUpdateWithWhereUniqueWithoutSchoolInput | Prisma.ParentStudentUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.ParentStudentUpdateManyWithWhereWithoutSchoolInput | Prisma.ParentStudentUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.ParentStudentScalarWhereInput | Prisma.ParentStudentScalarWhereInput[];
};
export type ParentStudentUncheckedUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutSchoolInput, Prisma.ParentStudentUncheckedCreateWithoutSchoolInput> | Prisma.ParentStudentCreateWithoutSchoolInput[] | Prisma.ParentStudentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutSchoolInput | Prisma.ParentStudentCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.ParentStudentUpsertWithWhereUniqueWithoutSchoolInput | Prisma.ParentStudentUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.ParentStudentCreateManySchoolInputEnvelope;
    set?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    disconnect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    delete?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    update?: Prisma.ParentStudentUpdateWithWhereUniqueWithoutSchoolInput | Prisma.ParentStudentUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.ParentStudentUpdateManyWithWhereWithoutSchoolInput | Prisma.ParentStudentUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.ParentStudentScalarWhereInput | Prisma.ParentStudentScalarWhereInput[];
};
export type ParentStudentCreateNestedManyWithoutParentMembershipInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutParentMembershipInput, Prisma.ParentStudentUncheckedCreateWithoutParentMembershipInput> | Prisma.ParentStudentCreateWithoutParentMembershipInput[] | Prisma.ParentStudentUncheckedCreateWithoutParentMembershipInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutParentMembershipInput | Prisma.ParentStudentCreateOrConnectWithoutParentMembershipInput[];
    createMany?: Prisma.ParentStudentCreateManyParentMembershipInputEnvelope;
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
};
export type ParentStudentUncheckedCreateNestedManyWithoutParentMembershipInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutParentMembershipInput, Prisma.ParentStudentUncheckedCreateWithoutParentMembershipInput> | Prisma.ParentStudentCreateWithoutParentMembershipInput[] | Prisma.ParentStudentUncheckedCreateWithoutParentMembershipInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutParentMembershipInput | Prisma.ParentStudentCreateOrConnectWithoutParentMembershipInput[];
    createMany?: Prisma.ParentStudentCreateManyParentMembershipInputEnvelope;
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
};
export type ParentStudentUpdateManyWithoutParentMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutParentMembershipInput, Prisma.ParentStudentUncheckedCreateWithoutParentMembershipInput> | Prisma.ParentStudentCreateWithoutParentMembershipInput[] | Prisma.ParentStudentUncheckedCreateWithoutParentMembershipInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutParentMembershipInput | Prisma.ParentStudentCreateOrConnectWithoutParentMembershipInput[];
    upsert?: Prisma.ParentStudentUpsertWithWhereUniqueWithoutParentMembershipInput | Prisma.ParentStudentUpsertWithWhereUniqueWithoutParentMembershipInput[];
    createMany?: Prisma.ParentStudentCreateManyParentMembershipInputEnvelope;
    set?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    disconnect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    delete?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    update?: Prisma.ParentStudentUpdateWithWhereUniqueWithoutParentMembershipInput | Prisma.ParentStudentUpdateWithWhereUniqueWithoutParentMembershipInput[];
    updateMany?: Prisma.ParentStudentUpdateManyWithWhereWithoutParentMembershipInput | Prisma.ParentStudentUpdateManyWithWhereWithoutParentMembershipInput[];
    deleteMany?: Prisma.ParentStudentScalarWhereInput | Prisma.ParentStudentScalarWhereInput[];
};
export type ParentStudentUncheckedUpdateManyWithoutParentMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutParentMembershipInput, Prisma.ParentStudentUncheckedCreateWithoutParentMembershipInput> | Prisma.ParentStudentCreateWithoutParentMembershipInput[] | Prisma.ParentStudentUncheckedCreateWithoutParentMembershipInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutParentMembershipInput | Prisma.ParentStudentCreateOrConnectWithoutParentMembershipInput[];
    upsert?: Prisma.ParentStudentUpsertWithWhereUniqueWithoutParentMembershipInput | Prisma.ParentStudentUpsertWithWhereUniqueWithoutParentMembershipInput[];
    createMany?: Prisma.ParentStudentCreateManyParentMembershipInputEnvelope;
    set?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    disconnect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    delete?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    update?: Prisma.ParentStudentUpdateWithWhereUniqueWithoutParentMembershipInput | Prisma.ParentStudentUpdateWithWhereUniqueWithoutParentMembershipInput[];
    updateMany?: Prisma.ParentStudentUpdateManyWithWhereWithoutParentMembershipInput | Prisma.ParentStudentUpdateManyWithWhereWithoutParentMembershipInput[];
    deleteMany?: Prisma.ParentStudentScalarWhereInput | Prisma.ParentStudentScalarWhereInput[];
};
export type ParentStudentCreateNestedManyWithoutStudentInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutStudentInput, Prisma.ParentStudentUncheckedCreateWithoutStudentInput> | Prisma.ParentStudentCreateWithoutStudentInput[] | Prisma.ParentStudentUncheckedCreateWithoutStudentInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutStudentInput | Prisma.ParentStudentCreateOrConnectWithoutStudentInput[];
    createMany?: Prisma.ParentStudentCreateManyStudentInputEnvelope;
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
};
export type ParentStudentUncheckedCreateNestedManyWithoutStudentInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutStudentInput, Prisma.ParentStudentUncheckedCreateWithoutStudentInput> | Prisma.ParentStudentCreateWithoutStudentInput[] | Prisma.ParentStudentUncheckedCreateWithoutStudentInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutStudentInput | Prisma.ParentStudentCreateOrConnectWithoutStudentInput[];
    createMany?: Prisma.ParentStudentCreateManyStudentInputEnvelope;
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
};
export type ParentStudentUpdateManyWithoutStudentNestedInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutStudentInput, Prisma.ParentStudentUncheckedCreateWithoutStudentInput> | Prisma.ParentStudentCreateWithoutStudentInput[] | Prisma.ParentStudentUncheckedCreateWithoutStudentInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutStudentInput | Prisma.ParentStudentCreateOrConnectWithoutStudentInput[];
    upsert?: Prisma.ParentStudentUpsertWithWhereUniqueWithoutStudentInput | Prisma.ParentStudentUpsertWithWhereUniqueWithoutStudentInput[];
    createMany?: Prisma.ParentStudentCreateManyStudentInputEnvelope;
    set?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    disconnect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    delete?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    update?: Prisma.ParentStudentUpdateWithWhereUniqueWithoutStudentInput | Prisma.ParentStudentUpdateWithWhereUniqueWithoutStudentInput[];
    updateMany?: Prisma.ParentStudentUpdateManyWithWhereWithoutStudentInput | Prisma.ParentStudentUpdateManyWithWhereWithoutStudentInput[];
    deleteMany?: Prisma.ParentStudentScalarWhereInput | Prisma.ParentStudentScalarWhereInput[];
};
export type ParentStudentUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: Prisma.XOR<Prisma.ParentStudentCreateWithoutStudentInput, Prisma.ParentStudentUncheckedCreateWithoutStudentInput> | Prisma.ParentStudentCreateWithoutStudentInput[] | Prisma.ParentStudentUncheckedCreateWithoutStudentInput[];
    connectOrCreate?: Prisma.ParentStudentCreateOrConnectWithoutStudentInput | Prisma.ParentStudentCreateOrConnectWithoutStudentInput[];
    upsert?: Prisma.ParentStudentUpsertWithWhereUniqueWithoutStudentInput | Prisma.ParentStudentUpsertWithWhereUniqueWithoutStudentInput[];
    createMany?: Prisma.ParentStudentCreateManyStudentInputEnvelope;
    set?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    disconnect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    delete?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    connect?: Prisma.ParentStudentWhereUniqueInput | Prisma.ParentStudentWhereUniqueInput[];
    update?: Prisma.ParentStudentUpdateWithWhereUniqueWithoutStudentInput | Prisma.ParentStudentUpdateWithWhereUniqueWithoutStudentInput[];
    updateMany?: Prisma.ParentStudentUpdateManyWithWhereWithoutStudentInput | Prisma.ParentStudentUpdateManyWithWhereWithoutStudentInput[];
    deleteMany?: Prisma.ParentStudentScalarWhereInput | Prisma.ParentStudentScalarWhereInput[];
};
export type EnumParentRelationshipFieldUpdateOperationsInput = {
    set?: $Enums.ParentRelationship;
};
export type ParentStudentCreateWithoutSchoolInput = {
    id?: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    parentMembership: Prisma.SchoolMembershipCreateNestedOneWithoutParentLinksInput;
    student: Prisma.StudentCreateNestedOneWithoutParentLinksInput;
};
export type ParentStudentUncheckedCreateWithoutSchoolInput = {
    id?: string;
    parentMembershipId: string;
    studentId: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ParentStudentCreateOrConnectWithoutSchoolInput = {
    where: Prisma.ParentStudentWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParentStudentCreateWithoutSchoolInput, Prisma.ParentStudentUncheckedCreateWithoutSchoolInput>;
};
export type ParentStudentCreateManySchoolInputEnvelope = {
    data: Prisma.ParentStudentCreateManySchoolInput | Prisma.ParentStudentCreateManySchoolInput[];
    skipDuplicates?: boolean;
};
export type ParentStudentUpsertWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.ParentStudentWhereUniqueInput;
    update: Prisma.XOR<Prisma.ParentStudentUpdateWithoutSchoolInput, Prisma.ParentStudentUncheckedUpdateWithoutSchoolInput>;
    create: Prisma.XOR<Prisma.ParentStudentCreateWithoutSchoolInput, Prisma.ParentStudentUncheckedCreateWithoutSchoolInput>;
};
export type ParentStudentUpdateWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.ParentStudentWhereUniqueInput;
    data: Prisma.XOR<Prisma.ParentStudentUpdateWithoutSchoolInput, Prisma.ParentStudentUncheckedUpdateWithoutSchoolInput>;
};
export type ParentStudentUpdateManyWithWhereWithoutSchoolInput = {
    where: Prisma.ParentStudentScalarWhereInput;
    data: Prisma.XOR<Prisma.ParentStudentUpdateManyMutationInput, Prisma.ParentStudentUncheckedUpdateManyWithoutSchoolInput>;
};
export type ParentStudentScalarWhereInput = {
    AND?: Prisma.ParentStudentScalarWhereInput | Prisma.ParentStudentScalarWhereInput[];
    OR?: Prisma.ParentStudentScalarWhereInput[];
    NOT?: Prisma.ParentStudentScalarWhereInput | Prisma.ParentStudentScalarWhereInput[];
    id?: Prisma.UuidFilter<"ParentStudent"> | string;
    schoolId?: Prisma.UuidFilter<"ParentStudent"> | string;
    parentMembershipId?: Prisma.UuidFilter<"ParentStudent"> | string;
    studentId?: Prisma.UuidFilter<"ParentStudent"> | string;
    relationship?: Prisma.EnumParentRelationshipFilter<"ParentStudent"> | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFilter<"ParentStudent"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"ParentStudent"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ParentStudent"> | Date | string;
};
export type ParentStudentCreateWithoutParentMembershipInput = {
    id?: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutParentStudentsInput;
    student: Prisma.StudentCreateNestedOneWithoutParentLinksInput;
};
export type ParentStudentUncheckedCreateWithoutParentMembershipInput = {
    id?: string;
    studentId: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ParentStudentCreateOrConnectWithoutParentMembershipInput = {
    where: Prisma.ParentStudentWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParentStudentCreateWithoutParentMembershipInput, Prisma.ParentStudentUncheckedCreateWithoutParentMembershipInput>;
};
export type ParentStudentCreateManyParentMembershipInputEnvelope = {
    data: Prisma.ParentStudentCreateManyParentMembershipInput | Prisma.ParentStudentCreateManyParentMembershipInput[];
    skipDuplicates?: boolean;
};
export type ParentStudentUpsertWithWhereUniqueWithoutParentMembershipInput = {
    where: Prisma.ParentStudentWhereUniqueInput;
    update: Prisma.XOR<Prisma.ParentStudentUpdateWithoutParentMembershipInput, Prisma.ParentStudentUncheckedUpdateWithoutParentMembershipInput>;
    create: Prisma.XOR<Prisma.ParentStudentCreateWithoutParentMembershipInput, Prisma.ParentStudentUncheckedCreateWithoutParentMembershipInput>;
};
export type ParentStudentUpdateWithWhereUniqueWithoutParentMembershipInput = {
    where: Prisma.ParentStudentWhereUniqueInput;
    data: Prisma.XOR<Prisma.ParentStudentUpdateWithoutParentMembershipInput, Prisma.ParentStudentUncheckedUpdateWithoutParentMembershipInput>;
};
export type ParentStudentUpdateManyWithWhereWithoutParentMembershipInput = {
    where: Prisma.ParentStudentScalarWhereInput;
    data: Prisma.XOR<Prisma.ParentStudentUpdateManyMutationInput, Prisma.ParentStudentUncheckedUpdateManyWithoutParentMembershipInput>;
};
export type ParentStudentCreateWithoutStudentInput = {
    id?: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutParentStudentsInput;
    parentMembership: Prisma.SchoolMembershipCreateNestedOneWithoutParentLinksInput;
};
export type ParentStudentUncheckedCreateWithoutStudentInput = {
    id?: string;
    parentMembershipId: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ParentStudentCreateOrConnectWithoutStudentInput = {
    where: Prisma.ParentStudentWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParentStudentCreateWithoutStudentInput, Prisma.ParentStudentUncheckedCreateWithoutStudentInput>;
};
export type ParentStudentCreateManyStudentInputEnvelope = {
    data: Prisma.ParentStudentCreateManyStudentInput | Prisma.ParentStudentCreateManyStudentInput[];
    skipDuplicates?: boolean;
};
export type ParentStudentUpsertWithWhereUniqueWithoutStudentInput = {
    where: Prisma.ParentStudentWhereUniqueInput;
    update: Prisma.XOR<Prisma.ParentStudentUpdateWithoutStudentInput, Prisma.ParentStudentUncheckedUpdateWithoutStudentInput>;
    create: Prisma.XOR<Prisma.ParentStudentCreateWithoutStudentInput, Prisma.ParentStudentUncheckedCreateWithoutStudentInput>;
};
export type ParentStudentUpdateWithWhereUniqueWithoutStudentInput = {
    where: Prisma.ParentStudentWhereUniqueInput;
    data: Prisma.XOR<Prisma.ParentStudentUpdateWithoutStudentInput, Prisma.ParentStudentUncheckedUpdateWithoutStudentInput>;
};
export type ParentStudentUpdateManyWithWhereWithoutStudentInput = {
    where: Prisma.ParentStudentScalarWhereInput;
    data: Prisma.XOR<Prisma.ParentStudentUpdateManyMutationInput, Prisma.ParentStudentUncheckedUpdateManyWithoutStudentInput>;
};
export type ParentStudentCreateManySchoolInput = {
    id?: string;
    parentMembershipId: string;
    studentId: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ParentStudentUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parentMembership?: Prisma.SchoolMembershipUpdateOneRequiredWithoutParentLinksNestedInput;
    student?: Prisma.StudentUpdateOneRequiredWithoutParentLinksNestedInput;
};
export type ParentStudentUncheckedUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    parentMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ParentStudentUncheckedUpdateManyWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    parentMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ParentStudentCreateManyParentMembershipInput = {
    id?: string;
    studentId: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ParentStudentUpdateWithoutParentMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutParentStudentsNestedInput;
    student?: Prisma.StudentUpdateOneRequiredWithoutParentLinksNestedInput;
};
export type ParentStudentUncheckedUpdateWithoutParentMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ParentStudentUncheckedUpdateManyWithoutParentMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ParentStudentCreateManyStudentInput = {
    id?: string;
    parentMembershipId: string;
    relationship?: $Enums.ParentRelationship;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ParentStudentUpdateWithoutStudentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutParentStudentsNestedInput;
    parentMembership?: Prisma.SchoolMembershipUpdateOneRequiredWithoutParentLinksNestedInput;
};
export type ParentStudentUncheckedUpdateWithoutStudentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    parentMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ParentStudentUncheckedUpdateManyWithoutStudentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    parentMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.EnumParentRelationshipFieldUpdateOperationsInput | $Enums.ParentRelationship;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ParentStudentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    parentMembershipId?: boolean;
    studentId?: boolean;
    relationship?: boolean;
    isPrimary?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    parentMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["parentStudent"]>;
export type ParentStudentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    parentMembershipId?: boolean;
    studentId?: boolean;
    relationship?: boolean;
    isPrimary?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    parentMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["parentStudent"]>;
export type ParentStudentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    parentMembershipId?: boolean;
    studentId?: boolean;
    relationship?: boolean;
    isPrimary?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    parentMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["parentStudent"]>;
export type ParentStudentSelectScalar = {
    id?: boolean;
    schoolId?: boolean;
    parentMembershipId?: boolean;
    studentId?: boolean;
    relationship?: boolean;
    isPrimary?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type ParentStudentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "schoolId" | "parentMembershipId" | "studentId" | "relationship" | "isPrimary" | "createdAt" | "updatedAt", ExtArgs["result"]["parentStudent"]>;
export type ParentStudentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    parentMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
};
export type ParentStudentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    parentMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
};
export type ParentStudentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    parentMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
};
export type $ParentStudentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ParentStudent";
    objects: {
        school: Prisma.$SchoolPayload<ExtArgs>;
        parentMembership: Prisma.$SchoolMembershipPayload<ExtArgs>;
        student: Prisma.$StudentPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        schoolId: string;
        parentMembershipId: string;
        studentId: string;
        relationship: $Enums.ParentRelationship;
        isPrimary: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["parentStudent"]>;
    composites: {};
};
export type ParentStudentGetPayload<S extends boolean | null | undefined | ParentStudentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload, S>;
export type ParentStudentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ParentStudentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ParentStudentCountAggregateInputType | true;
};
export interface ParentStudentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ParentStudent'];
        meta: {
            name: 'ParentStudent';
        };
    };
    findUnique<T extends ParentStudentFindUniqueArgs>(args: Prisma.SelectSubset<T, ParentStudentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ParentStudentClient<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ParentStudentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ParentStudentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ParentStudentClient<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ParentStudentFindFirstArgs>(args?: Prisma.SelectSubset<T, ParentStudentFindFirstArgs<ExtArgs>>): Prisma.Prisma__ParentStudentClient<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ParentStudentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ParentStudentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ParentStudentClient<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ParentStudentFindManyArgs>(args?: Prisma.SelectSubset<T, ParentStudentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ParentStudentCreateArgs>(args: Prisma.SelectSubset<T, ParentStudentCreateArgs<ExtArgs>>): Prisma.Prisma__ParentStudentClient<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ParentStudentCreateManyArgs>(args?: Prisma.SelectSubset<T, ParentStudentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ParentStudentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ParentStudentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ParentStudentDeleteArgs>(args: Prisma.SelectSubset<T, ParentStudentDeleteArgs<ExtArgs>>): Prisma.Prisma__ParentStudentClient<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ParentStudentUpdateArgs>(args: Prisma.SelectSubset<T, ParentStudentUpdateArgs<ExtArgs>>): Prisma.Prisma__ParentStudentClient<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ParentStudentDeleteManyArgs>(args?: Prisma.SelectSubset<T, ParentStudentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ParentStudentUpdateManyArgs>(args: Prisma.SelectSubset<T, ParentStudentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ParentStudentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ParentStudentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ParentStudentUpsertArgs>(args: Prisma.SelectSubset<T, ParentStudentUpsertArgs<ExtArgs>>): Prisma.Prisma__ParentStudentClient<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ParentStudentCountArgs>(args?: Prisma.Subset<T, ParentStudentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ParentStudentCountAggregateOutputType> : number>;
    aggregate<T extends ParentStudentAggregateArgs>(args: Prisma.Subset<T, ParentStudentAggregateArgs>): Prisma.PrismaPromise<GetParentStudentAggregateType<T>>;
    groupBy<T extends ParentStudentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ParentStudentGroupByArgs['orderBy'];
    } : {
        orderBy?: ParentStudentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ParentStudentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetParentStudentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ParentStudentFieldRefs;
}
export interface Prisma__ParentStudentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    school<T extends Prisma.SchoolDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolDefaultArgs<ExtArgs>>): Prisma.Prisma__SchoolClient<runtime.Types.Result.GetResult<Prisma.$SchoolPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    parentMembership<T extends Prisma.SchoolMembershipDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolMembershipDefaultArgs<ExtArgs>>): Prisma.Prisma__SchoolMembershipClient<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    student<T extends Prisma.StudentDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StudentDefaultArgs<ExtArgs>>): Prisma.Prisma__StudentClient<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ParentStudentFieldRefs {
    readonly id: Prisma.FieldRef<"ParentStudent", 'String'>;
    readonly schoolId: Prisma.FieldRef<"ParentStudent", 'String'>;
    readonly parentMembershipId: Prisma.FieldRef<"ParentStudent", 'String'>;
    readonly studentId: Prisma.FieldRef<"ParentStudent", 'String'>;
    readonly relationship: Prisma.FieldRef<"ParentStudent", 'ParentRelationship'>;
    readonly isPrimary: Prisma.FieldRef<"ParentStudent", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"ParentStudent", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"ParentStudent", 'DateTime'>;
}
export type ParentStudentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParentStudentSelect<ExtArgs> | null;
    omit?: Prisma.ParentStudentOmit<ExtArgs> | null;
    include?: Prisma.ParentStudentInclude<ExtArgs> | null;
    where: Prisma.ParentStudentWhereUniqueInput;
};
export type ParentStudentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParentStudentSelect<ExtArgs> | null;
    omit?: Prisma.ParentStudentOmit<ExtArgs> | null;
    include?: Prisma.ParentStudentInclude<ExtArgs> | null;
    where: Prisma.ParentStudentWhereUniqueInput;
};
export type ParentStudentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ParentStudentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ParentStudentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ParentStudentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParentStudentSelect<ExtArgs> | null;
    omit?: Prisma.ParentStudentOmit<ExtArgs> | null;
    include?: Prisma.ParentStudentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ParentStudentCreateInput, Prisma.ParentStudentUncheckedCreateInput>;
};
export type ParentStudentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ParentStudentCreateManyInput | Prisma.ParentStudentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ParentStudentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParentStudentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ParentStudentOmit<ExtArgs> | null;
    data: Prisma.ParentStudentCreateManyInput | Prisma.ParentStudentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ParentStudentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ParentStudentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParentStudentSelect<ExtArgs> | null;
    omit?: Prisma.ParentStudentOmit<ExtArgs> | null;
    include?: Prisma.ParentStudentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ParentStudentUpdateInput, Prisma.ParentStudentUncheckedUpdateInput>;
    where: Prisma.ParentStudentWhereUniqueInput;
};
export type ParentStudentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ParentStudentUpdateManyMutationInput, Prisma.ParentStudentUncheckedUpdateManyInput>;
    where?: Prisma.ParentStudentWhereInput;
    limit?: number;
};
export type ParentStudentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParentStudentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ParentStudentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ParentStudentUpdateManyMutationInput, Prisma.ParentStudentUncheckedUpdateManyInput>;
    where?: Prisma.ParentStudentWhereInput;
    limit?: number;
    include?: Prisma.ParentStudentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ParentStudentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParentStudentSelect<ExtArgs> | null;
    omit?: Prisma.ParentStudentOmit<ExtArgs> | null;
    include?: Prisma.ParentStudentInclude<ExtArgs> | null;
    where: Prisma.ParentStudentWhereUniqueInput;
    create: Prisma.XOR<Prisma.ParentStudentCreateInput, Prisma.ParentStudentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ParentStudentUpdateInput, Prisma.ParentStudentUncheckedUpdateInput>;
};
export type ParentStudentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParentStudentSelect<ExtArgs> | null;
    omit?: Prisma.ParentStudentOmit<ExtArgs> | null;
    include?: Prisma.ParentStudentInclude<ExtArgs> | null;
    where: Prisma.ParentStudentWhereUniqueInput;
};
export type ParentStudentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParentStudentWhereInput;
    limit?: number;
};
export type ParentStudentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ParentStudentSelect<ExtArgs> | null;
    omit?: Prisma.ParentStudentOmit<ExtArgs> | null;
    include?: Prisma.ParentStudentInclude<ExtArgs> | null;
};
