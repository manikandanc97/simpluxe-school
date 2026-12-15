import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type TeacherSectionAssignmentModel = runtime.Types.Result.DefaultSelection<Prisma.$TeacherSectionAssignmentPayload>;
export type AggregateTeacherSectionAssignment = {
    _count: TeacherSectionAssignmentCountAggregateOutputType | null;
    _min: TeacherSectionAssignmentMinAggregateOutputType | null;
    _max: TeacherSectionAssignmentMaxAggregateOutputType | null;
};
export type TeacherSectionAssignmentMinAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    teacherMembershipId: string | null;
    sectionId: string | null;
    subjectName: string | null;
    isClassTeacher: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type TeacherSectionAssignmentMaxAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    teacherMembershipId: string | null;
    sectionId: string | null;
    subjectName: string | null;
    isClassTeacher: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type TeacherSectionAssignmentCountAggregateOutputType = {
    id: number;
    schoolId: number;
    teacherMembershipId: number;
    sectionId: number;
    subjectName: number;
    isClassTeacher: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type TeacherSectionAssignmentMinAggregateInputType = {
    id?: true;
    schoolId?: true;
    teacherMembershipId?: true;
    sectionId?: true;
    subjectName?: true;
    isClassTeacher?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type TeacherSectionAssignmentMaxAggregateInputType = {
    id?: true;
    schoolId?: true;
    teacherMembershipId?: true;
    sectionId?: true;
    subjectName?: true;
    isClassTeacher?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type TeacherSectionAssignmentCountAggregateInputType = {
    id?: true;
    schoolId?: true;
    teacherMembershipId?: true;
    sectionId?: true;
    subjectName?: true;
    isClassTeacher?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type TeacherSectionAssignmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeacherSectionAssignmentWhereInput;
    orderBy?: Prisma.TeacherSectionAssignmentOrderByWithRelationInput | Prisma.TeacherSectionAssignmentOrderByWithRelationInput[];
    cursor?: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | TeacherSectionAssignmentCountAggregateInputType;
    _min?: TeacherSectionAssignmentMinAggregateInputType;
    _max?: TeacherSectionAssignmentMaxAggregateInputType;
};
export type GetTeacherSectionAssignmentAggregateType<T extends TeacherSectionAssignmentAggregateArgs> = {
    [P in keyof T & keyof AggregateTeacherSectionAssignment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTeacherSectionAssignment[P]> : Prisma.GetScalarType<T[P], AggregateTeacherSectionAssignment[P]>;
};
export type TeacherSectionAssignmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeacherSectionAssignmentWhereInput;
    orderBy?: Prisma.TeacherSectionAssignmentOrderByWithAggregationInput | Prisma.TeacherSectionAssignmentOrderByWithAggregationInput[];
    by: Prisma.TeacherSectionAssignmentScalarFieldEnum[] | Prisma.TeacherSectionAssignmentScalarFieldEnum;
    having?: Prisma.TeacherSectionAssignmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TeacherSectionAssignmentCountAggregateInputType | true;
    _min?: TeacherSectionAssignmentMinAggregateInputType;
    _max?: TeacherSectionAssignmentMaxAggregateInputType;
};
export type TeacherSectionAssignmentGroupByOutputType = {
    id: string;
    schoolId: string;
    teacherMembershipId: string;
    sectionId: string;
    subjectName: string | null;
    isClassTeacher: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: TeacherSectionAssignmentCountAggregateOutputType | null;
    _min: TeacherSectionAssignmentMinAggregateOutputType | null;
    _max: TeacherSectionAssignmentMaxAggregateOutputType | null;
};
export type GetTeacherSectionAssignmentGroupByPayload<T extends TeacherSectionAssignmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TeacherSectionAssignmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TeacherSectionAssignmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TeacherSectionAssignmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TeacherSectionAssignmentGroupByOutputType[P]>;
}>>;
export type TeacherSectionAssignmentWhereInput = {
    AND?: Prisma.TeacherSectionAssignmentWhereInput | Prisma.TeacherSectionAssignmentWhereInput[];
    OR?: Prisma.TeacherSectionAssignmentWhereInput[];
    NOT?: Prisma.TeacherSectionAssignmentWhereInput | Prisma.TeacherSectionAssignmentWhereInput[];
    id?: Prisma.UuidFilter<"TeacherSectionAssignment"> | string;
    schoolId?: Prisma.UuidFilter<"TeacherSectionAssignment"> | string;
    teacherMembershipId?: Prisma.UuidFilter<"TeacherSectionAssignment"> | string;
    sectionId?: Prisma.UuidFilter<"TeacherSectionAssignment"> | string;
    subjectName?: Prisma.StringNullableFilter<"TeacherSectionAssignment"> | string | null;
    isClassTeacher?: Prisma.BoolFilter<"TeacherSectionAssignment"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"TeacherSectionAssignment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"TeacherSectionAssignment"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    teacherMembership?: Prisma.XOR<Prisma.SchoolMembershipScalarRelationFilter, Prisma.SchoolMembershipWhereInput>;
    section?: Prisma.XOR<Prisma.SectionScalarRelationFilter, Prisma.SectionWhereInput>;
};
export type TeacherSectionAssignmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    teacherMembershipId?: Prisma.SortOrder;
    sectionId?: Prisma.SortOrder;
    subjectName?: Prisma.SortOrderInput | Prisma.SortOrder;
    isClassTeacher?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    school?: Prisma.SchoolOrderByWithRelationInput;
    teacherMembership?: Prisma.SchoolMembershipOrderByWithRelationInput;
    section?: Prisma.SectionOrderByWithRelationInput;
};
export type TeacherSectionAssignmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.TeacherSectionAssignmentWhereInput | Prisma.TeacherSectionAssignmentWhereInput[];
    OR?: Prisma.TeacherSectionAssignmentWhereInput[];
    NOT?: Prisma.TeacherSectionAssignmentWhereInput | Prisma.TeacherSectionAssignmentWhereInput[];
    schoolId?: Prisma.UuidFilter<"TeacherSectionAssignment"> | string;
    teacherMembershipId?: Prisma.UuidFilter<"TeacherSectionAssignment"> | string;
    sectionId?: Prisma.UuidFilter<"TeacherSectionAssignment"> | string;
    subjectName?: Prisma.StringNullableFilter<"TeacherSectionAssignment"> | string | null;
    isClassTeacher?: Prisma.BoolFilter<"TeacherSectionAssignment"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"TeacherSectionAssignment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"TeacherSectionAssignment"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    teacherMembership?: Prisma.XOR<Prisma.SchoolMembershipScalarRelationFilter, Prisma.SchoolMembershipWhereInput>;
    section?: Prisma.XOR<Prisma.SectionScalarRelationFilter, Prisma.SectionWhereInput>;
}, "id">;
export type TeacherSectionAssignmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    teacherMembershipId?: Prisma.SortOrder;
    sectionId?: Prisma.SortOrder;
    subjectName?: Prisma.SortOrderInput | Prisma.SortOrder;
    isClassTeacher?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.TeacherSectionAssignmentCountOrderByAggregateInput;
    _max?: Prisma.TeacherSectionAssignmentMaxOrderByAggregateInput;
    _min?: Prisma.TeacherSectionAssignmentMinOrderByAggregateInput;
};
export type TeacherSectionAssignmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.TeacherSectionAssignmentScalarWhereWithAggregatesInput | Prisma.TeacherSectionAssignmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.TeacherSectionAssignmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TeacherSectionAssignmentScalarWhereWithAggregatesInput | Prisma.TeacherSectionAssignmentScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"TeacherSectionAssignment"> | string;
    schoolId?: Prisma.UuidWithAggregatesFilter<"TeacherSectionAssignment"> | string;
    teacherMembershipId?: Prisma.UuidWithAggregatesFilter<"TeacherSectionAssignment"> | string;
    sectionId?: Prisma.UuidWithAggregatesFilter<"TeacherSectionAssignment"> | string;
    subjectName?: Prisma.StringNullableWithAggregatesFilter<"TeacherSectionAssignment"> | string | null;
    isClassTeacher?: Prisma.BoolWithAggregatesFilter<"TeacherSectionAssignment"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"TeacherSectionAssignment"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"TeacherSectionAssignment"> | Date | string;
};
export type TeacherSectionAssignmentCreateInput = {
    id?: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutTeacherSectionAssignmentsInput;
    teacherMembership: Prisma.SchoolMembershipCreateNestedOneWithoutTeacherAssignmentsInput;
    section: Prisma.SectionCreateNestedOneWithoutTeacherAssignmentsInput;
};
export type TeacherSectionAssignmentUncheckedCreateInput = {
    id?: string;
    schoolId: string;
    teacherMembershipId: string;
    sectionId: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TeacherSectionAssignmentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutTeacherSectionAssignmentsNestedInput;
    teacherMembership?: Prisma.SchoolMembershipUpdateOneRequiredWithoutTeacherAssignmentsNestedInput;
    section?: Prisma.SectionUpdateOneRequiredWithoutTeacherAssignmentsNestedInput;
};
export type TeacherSectionAssignmentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherSectionAssignmentCreateManyInput = {
    id?: string;
    schoolId: string;
    teacherMembershipId: string;
    sectionId: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TeacherSectionAssignmentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherSectionAssignmentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherSectionAssignmentListRelationFilter = {
    every?: Prisma.TeacherSectionAssignmentWhereInput;
    some?: Prisma.TeacherSectionAssignmentWhereInput;
    none?: Prisma.TeacherSectionAssignmentWhereInput;
};
export type TeacherSectionAssignmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TeacherSectionAssignmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    teacherMembershipId?: Prisma.SortOrder;
    sectionId?: Prisma.SortOrder;
    subjectName?: Prisma.SortOrder;
    isClassTeacher?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TeacherSectionAssignmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    teacherMembershipId?: Prisma.SortOrder;
    sectionId?: Prisma.SortOrder;
    subjectName?: Prisma.SortOrder;
    isClassTeacher?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TeacherSectionAssignmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    teacherMembershipId?: Prisma.SortOrder;
    sectionId?: Prisma.SortOrder;
    subjectName?: Prisma.SortOrder;
    isClassTeacher?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TeacherSectionAssignmentCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSchoolInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSchoolInput> | Prisma.TeacherSectionAssignmentCreateWithoutSchoolInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSchoolInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManySchoolInputEnvelope;
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
};
export type TeacherSectionAssignmentUncheckedCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSchoolInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSchoolInput> | Prisma.TeacherSectionAssignmentCreateWithoutSchoolInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSchoolInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManySchoolInputEnvelope;
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
};
export type TeacherSectionAssignmentUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSchoolInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSchoolInput> | Prisma.TeacherSectionAssignmentCreateWithoutSchoolInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSchoolInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutSchoolInput | Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManySchoolInputEnvelope;
    set?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    disconnect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    delete?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    update?: Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutSchoolInput | Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutSchoolInput | Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.TeacherSectionAssignmentScalarWhereInput | Prisma.TeacherSectionAssignmentScalarWhereInput[];
};
export type TeacherSectionAssignmentUncheckedUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSchoolInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSchoolInput> | Prisma.TeacherSectionAssignmentCreateWithoutSchoolInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSchoolInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutSchoolInput | Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManySchoolInputEnvelope;
    set?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    disconnect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    delete?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    update?: Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutSchoolInput | Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutSchoolInput | Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.TeacherSectionAssignmentScalarWhereInput | Prisma.TeacherSectionAssignmentScalarWhereInput[];
};
export type TeacherSectionAssignmentCreateNestedManyWithoutTeacherMembershipInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutTeacherMembershipInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutTeacherMembershipInput> | Prisma.TeacherSectionAssignmentCreateWithoutTeacherMembershipInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutTeacherMembershipInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutTeacherMembershipInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutTeacherMembershipInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManyTeacherMembershipInputEnvelope;
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
};
export type TeacherSectionAssignmentUncheckedCreateNestedManyWithoutTeacherMembershipInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutTeacherMembershipInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutTeacherMembershipInput> | Prisma.TeacherSectionAssignmentCreateWithoutTeacherMembershipInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutTeacherMembershipInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutTeacherMembershipInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutTeacherMembershipInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManyTeacherMembershipInputEnvelope;
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
};
export type TeacherSectionAssignmentUpdateManyWithoutTeacherMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutTeacherMembershipInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutTeacherMembershipInput> | Prisma.TeacherSectionAssignmentCreateWithoutTeacherMembershipInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutTeacherMembershipInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutTeacherMembershipInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutTeacherMembershipInput[];
    upsert?: Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutTeacherMembershipInput | Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutTeacherMembershipInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManyTeacherMembershipInputEnvelope;
    set?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    disconnect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    delete?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    update?: Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutTeacherMembershipInput | Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutTeacherMembershipInput[];
    updateMany?: Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutTeacherMembershipInput | Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutTeacherMembershipInput[];
    deleteMany?: Prisma.TeacherSectionAssignmentScalarWhereInput | Prisma.TeacherSectionAssignmentScalarWhereInput[];
};
export type TeacherSectionAssignmentUncheckedUpdateManyWithoutTeacherMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutTeacherMembershipInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutTeacherMembershipInput> | Prisma.TeacherSectionAssignmentCreateWithoutTeacherMembershipInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutTeacherMembershipInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutTeacherMembershipInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutTeacherMembershipInput[];
    upsert?: Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutTeacherMembershipInput | Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutTeacherMembershipInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManyTeacherMembershipInputEnvelope;
    set?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    disconnect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    delete?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    update?: Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutTeacherMembershipInput | Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutTeacherMembershipInput[];
    updateMany?: Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutTeacherMembershipInput | Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutTeacherMembershipInput[];
    deleteMany?: Prisma.TeacherSectionAssignmentScalarWhereInput | Prisma.TeacherSectionAssignmentScalarWhereInput[];
};
export type TeacherSectionAssignmentCreateNestedManyWithoutSectionInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSectionInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSectionInput> | Prisma.TeacherSectionAssignmentCreateWithoutSectionInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSectionInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSectionInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSectionInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManySectionInputEnvelope;
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
};
export type TeacherSectionAssignmentUncheckedCreateNestedManyWithoutSectionInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSectionInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSectionInput> | Prisma.TeacherSectionAssignmentCreateWithoutSectionInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSectionInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSectionInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSectionInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManySectionInputEnvelope;
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
};
export type TeacherSectionAssignmentUpdateManyWithoutSectionNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSectionInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSectionInput> | Prisma.TeacherSectionAssignmentCreateWithoutSectionInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSectionInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSectionInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSectionInput[];
    upsert?: Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutSectionInput | Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutSectionInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManySectionInputEnvelope;
    set?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    disconnect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    delete?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    update?: Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutSectionInput | Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutSectionInput[];
    updateMany?: Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutSectionInput | Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutSectionInput[];
    deleteMany?: Prisma.TeacherSectionAssignmentScalarWhereInput | Prisma.TeacherSectionAssignmentScalarWhereInput[];
};
export type TeacherSectionAssignmentUncheckedUpdateManyWithoutSectionNestedInput = {
    create?: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSectionInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSectionInput> | Prisma.TeacherSectionAssignmentCreateWithoutSectionInput[] | Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSectionInput[];
    connectOrCreate?: Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSectionInput | Prisma.TeacherSectionAssignmentCreateOrConnectWithoutSectionInput[];
    upsert?: Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutSectionInput | Prisma.TeacherSectionAssignmentUpsertWithWhereUniqueWithoutSectionInput[];
    createMany?: Prisma.TeacherSectionAssignmentCreateManySectionInputEnvelope;
    set?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    disconnect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    delete?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    connect?: Prisma.TeacherSectionAssignmentWhereUniqueInput | Prisma.TeacherSectionAssignmentWhereUniqueInput[];
    update?: Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutSectionInput | Prisma.TeacherSectionAssignmentUpdateWithWhereUniqueWithoutSectionInput[];
    updateMany?: Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutSectionInput | Prisma.TeacherSectionAssignmentUpdateManyWithWhereWithoutSectionInput[];
    deleteMany?: Prisma.TeacherSectionAssignmentScalarWhereInput | Prisma.TeacherSectionAssignmentScalarWhereInput[];
};
export type TeacherSectionAssignmentCreateWithoutSchoolInput = {
    id?: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teacherMembership: Prisma.SchoolMembershipCreateNestedOneWithoutTeacherAssignmentsInput;
    section: Prisma.SectionCreateNestedOneWithoutTeacherAssignmentsInput;
};
export type TeacherSectionAssignmentUncheckedCreateWithoutSchoolInput = {
    id?: string;
    teacherMembershipId: string;
    sectionId: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TeacherSectionAssignmentCreateOrConnectWithoutSchoolInput = {
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSchoolInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSchoolInput>;
};
export type TeacherSectionAssignmentCreateManySchoolInputEnvelope = {
    data: Prisma.TeacherSectionAssignmentCreateManySchoolInput | Prisma.TeacherSectionAssignmentCreateManySchoolInput[];
    skipDuplicates?: boolean;
};
export type TeacherSectionAssignmentUpsertWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateWithoutSchoolInput, Prisma.TeacherSectionAssignmentUncheckedUpdateWithoutSchoolInput>;
    create: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSchoolInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSchoolInput>;
};
export type TeacherSectionAssignmentUpdateWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateWithoutSchoolInput, Prisma.TeacherSectionAssignmentUncheckedUpdateWithoutSchoolInput>;
};
export type TeacherSectionAssignmentUpdateManyWithWhereWithoutSchoolInput = {
    where: Prisma.TeacherSectionAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateManyMutationInput, Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutSchoolInput>;
};
export type TeacherSectionAssignmentScalarWhereInput = {
    AND?: Prisma.TeacherSectionAssignmentScalarWhereInput | Prisma.TeacherSectionAssignmentScalarWhereInput[];
    OR?: Prisma.TeacherSectionAssignmentScalarWhereInput[];
    NOT?: Prisma.TeacherSectionAssignmentScalarWhereInput | Prisma.TeacherSectionAssignmentScalarWhereInput[];
    id?: Prisma.UuidFilter<"TeacherSectionAssignment"> | string;
    schoolId?: Prisma.UuidFilter<"TeacherSectionAssignment"> | string;
    teacherMembershipId?: Prisma.UuidFilter<"TeacherSectionAssignment"> | string;
    sectionId?: Prisma.UuidFilter<"TeacherSectionAssignment"> | string;
    subjectName?: Prisma.StringNullableFilter<"TeacherSectionAssignment"> | string | null;
    isClassTeacher?: Prisma.BoolFilter<"TeacherSectionAssignment"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"TeacherSectionAssignment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"TeacherSectionAssignment"> | Date | string;
};
export type TeacherSectionAssignmentCreateWithoutTeacherMembershipInput = {
    id?: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutTeacherSectionAssignmentsInput;
    section: Prisma.SectionCreateNestedOneWithoutTeacherAssignmentsInput;
};
export type TeacherSectionAssignmentUncheckedCreateWithoutTeacherMembershipInput = {
    id?: string;
    sectionId: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TeacherSectionAssignmentCreateOrConnectWithoutTeacherMembershipInput = {
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutTeacherMembershipInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutTeacherMembershipInput>;
};
export type TeacherSectionAssignmentCreateManyTeacherMembershipInputEnvelope = {
    data: Prisma.TeacherSectionAssignmentCreateManyTeacherMembershipInput | Prisma.TeacherSectionAssignmentCreateManyTeacherMembershipInput[];
    skipDuplicates?: boolean;
};
export type TeacherSectionAssignmentUpsertWithWhereUniqueWithoutTeacherMembershipInput = {
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateWithoutTeacherMembershipInput, Prisma.TeacherSectionAssignmentUncheckedUpdateWithoutTeacherMembershipInput>;
    create: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutTeacherMembershipInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutTeacherMembershipInput>;
};
export type TeacherSectionAssignmentUpdateWithWhereUniqueWithoutTeacherMembershipInput = {
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateWithoutTeacherMembershipInput, Prisma.TeacherSectionAssignmentUncheckedUpdateWithoutTeacherMembershipInput>;
};
export type TeacherSectionAssignmentUpdateManyWithWhereWithoutTeacherMembershipInput = {
    where: Prisma.TeacherSectionAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateManyMutationInput, Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutTeacherMembershipInput>;
};
export type TeacherSectionAssignmentCreateWithoutSectionInput = {
    id?: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutTeacherSectionAssignmentsInput;
    teacherMembership: Prisma.SchoolMembershipCreateNestedOneWithoutTeacherAssignmentsInput;
};
export type TeacherSectionAssignmentUncheckedCreateWithoutSectionInput = {
    id?: string;
    teacherMembershipId: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TeacherSectionAssignmentCreateOrConnectWithoutSectionInput = {
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSectionInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSectionInput>;
};
export type TeacherSectionAssignmentCreateManySectionInputEnvelope = {
    data: Prisma.TeacherSectionAssignmentCreateManySectionInput | Prisma.TeacherSectionAssignmentCreateManySectionInput[];
    skipDuplicates?: boolean;
};
export type TeacherSectionAssignmentUpsertWithWhereUniqueWithoutSectionInput = {
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateWithoutSectionInput, Prisma.TeacherSectionAssignmentUncheckedUpdateWithoutSectionInput>;
    create: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateWithoutSectionInput, Prisma.TeacherSectionAssignmentUncheckedCreateWithoutSectionInput>;
};
export type TeacherSectionAssignmentUpdateWithWhereUniqueWithoutSectionInput = {
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateWithoutSectionInput, Prisma.TeacherSectionAssignmentUncheckedUpdateWithoutSectionInput>;
};
export type TeacherSectionAssignmentUpdateManyWithWhereWithoutSectionInput = {
    where: Prisma.TeacherSectionAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateManyMutationInput, Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutSectionInput>;
};
export type TeacherSectionAssignmentCreateManySchoolInput = {
    id?: string;
    teacherMembershipId: string;
    sectionId: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TeacherSectionAssignmentUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teacherMembership?: Prisma.SchoolMembershipUpdateOneRequiredWithoutTeacherAssignmentsNestedInput;
    section?: Prisma.SectionUpdateOneRequiredWithoutTeacherAssignmentsNestedInput;
};
export type TeacherSectionAssignmentUncheckedUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherSectionAssignmentUncheckedUpdateManyWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherSectionAssignmentCreateManyTeacherMembershipInput = {
    id?: string;
    sectionId: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TeacherSectionAssignmentUpdateWithoutTeacherMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutTeacherSectionAssignmentsNestedInput;
    section?: Prisma.SectionUpdateOneRequiredWithoutTeacherAssignmentsNestedInput;
};
export type TeacherSectionAssignmentUncheckedUpdateWithoutTeacherMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherSectionAssignmentUncheckedUpdateManyWithoutTeacherMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherSectionAssignmentCreateManySectionInput = {
    id?: string;
    teacherMembershipId: string;
    subjectName?: string | null;
    isClassTeacher?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TeacherSectionAssignmentUpdateWithoutSectionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutTeacherSectionAssignmentsNestedInput;
    teacherMembership?: Prisma.SchoolMembershipUpdateOneRequiredWithoutTeacherAssignmentsNestedInput;
};
export type TeacherSectionAssignmentUncheckedUpdateWithoutSectionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherSectionAssignmentUncheckedUpdateManyWithoutSectionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teacherMembershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    subjectName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isClassTeacher?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TeacherSectionAssignmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    teacherMembershipId?: boolean;
    sectionId?: boolean;
    subjectName?: boolean;
    isClassTeacher?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    teacherMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["teacherSectionAssignment"]>;
export type TeacherSectionAssignmentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    teacherMembershipId?: boolean;
    sectionId?: boolean;
    subjectName?: boolean;
    isClassTeacher?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    teacherMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["teacherSectionAssignment"]>;
export type TeacherSectionAssignmentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    teacherMembershipId?: boolean;
    sectionId?: boolean;
    subjectName?: boolean;
    isClassTeacher?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    teacherMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["teacherSectionAssignment"]>;
export type TeacherSectionAssignmentSelectScalar = {
    id?: boolean;
    schoolId?: boolean;
    teacherMembershipId?: boolean;
    sectionId?: boolean;
    subjectName?: boolean;
    isClassTeacher?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type TeacherSectionAssignmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "schoolId" | "teacherMembershipId" | "sectionId" | "subjectName" | "isClassTeacher" | "createdAt" | "updatedAt", ExtArgs["result"]["teacherSectionAssignment"]>;
export type TeacherSectionAssignmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    teacherMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
};
export type TeacherSectionAssignmentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    teacherMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
};
export type TeacherSectionAssignmentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    teacherMembership?: boolean | Prisma.SchoolMembershipDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
};
export type $TeacherSectionAssignmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "TeacherSectionAssignment";
    objects: {
        school: Prisma.$SchoolPayload<ExtArgs>;
        teacherMembership: Prisma.$SchoolMembershipPayload<ExtArgs>;
        section: Prisma.$SectionPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        schoolId: string;
        teacherMembershipId: string;
        sectionId: string;
        subjectName: string | null;
        isClassTeacher: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["teacherSectionAssignment"]>;
    composites: {};
};
export type TeacherSectionAssignmentGetPayload<S extends boolean | null | undefined | TeacherSectionAssignmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload, S>;
export type TeacherSectionAssignmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TeacherSectionAssignmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TeacherSectionAssignmentCountAggregateInputType | true;
};
export interface TeacherSectionAssignmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['TeacherSectionAssignment'];
        meta: {
            name: 'TeacherSectionAssignment';
        };
    };
    findUnique<T extends TeacherSectionAssignmentFindUniqueArgs>(args: Prisma.SelectSubset<T, TeacherSectionAssignmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TeacherSectionAssignmentClient<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends TeacherSectionAssignmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TeacherSectionAssignmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeacherSectionAssignmentClient<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends TeacherSectionAssignmentFindFirstArgs>(args?: Prisma.SelectSubset<T, TeacherSectionAssignmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__TeacherSectionAssignmentClient<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends TeacherSectionAssignmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TeacherSectionAssignmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeacherSectionAssignmentClient<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends TeacherSectionAssignmentFindManyArgs>(args?: Prisma.SelectSubset<T, TeacherSectionAssignmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends TeacherSectionAssignmentCreateArgs>(args: Prisma.SelectSubset<T, TeacherSectionAssignmentCreateArgs<ExtArgs>>): Prisma.Prisma__TeacherSectionAssignmentClient<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends TeacherSectionAssignmentCreateManyArgs>(args?: Prisma.SelectSubset<T, TeacherSectionAssignmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends TeacherSectionAssignmentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TeacherSectionAssignmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends TeacherSectionAssignmentDeleteArgs>(args: Prisma.SelectSubset<T, TeacherSectionAssignmentDeleteArgs<ExtArgs>>): Prisma.Prisma__TeacherSectionAssignmentClient<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends TeacherSectionAssignmentUpdateArgs>(args: Prisma.SelectSubset<T, TeacherSectionAssignmentUpdateArgs<ExtArgs>>): Prisma.Prisma__TeacherSectionAssignmentClient<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends TeacherSectionAssignmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, TeacherSectionAssignmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends TeacherSectionAssignmentUpdateManyArgs>(args: Prisma.SelectSubset<T, TeacherSectionAssignmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends TeacherSectionAssignmentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TeacherSectionAssignmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends TeacherSectionAssignmentUpsertArgs>(args: Prisma.SelectSubset<T, TeacherSectionAssignmentUpsertArgs<ExtArgs>>): Prisma.Prisma__TeacherSectionAssignmentClient<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends TeacherSectionAssignmentCountArgs>(args?: Prisma.Subset<T, TeacherSectionAssignmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TeacherSectionAssignmentCountAggregateOutputType> : number>;
    aggregate<T extends TeacherSectionAssignmentAggregateArgs>(args: Prisma.Subset<T, TeacherSectionAssignmentAggregateArgs>): Prisma.PrismaPromise<GetTeacherSectionAssignmentAggregateType<T>>;
    groupBy<T extends TeacherSectionAssignmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TeacherSectionAssignmentGroupByArgs['orderBy'];
    } : {
        orderBy?: TeacherSectionAssignmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TeacherSectionAssignmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeacherSectionAssignmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: TeacherSectionAssignmentFieldRefs;
}
export interface Prisma__TeacherSectionAssignmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    school<T extends Prisma.SchoolDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolDefaultArgs<ExtArgs>>): Prisma.Prisma__SchoolClient<runtime.Types.Result.GetResult<Prisma.$SchoolPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    teacherMembership<T extends Prisma.SchoolMembershipDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolMembershipDefaultArgs<ExtArgs>>): Prisma.Prisma__SchoolMembershipClient<runtime.Types.Result.GetResult<Prisma.$SchoolMembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    section<T extends Prisma.SectionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SectionDefaultArgs<ExtArgs>>): Prisma.Prisma__SectionClient<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface TeacherSectionAssignmentFieldRefs {
    readonly id: Prisma.FieldRef<"TeacherSectionAssignment", 'String'>;
    readonly schoolId: Prisma.FieldRef<"TeacherSectionAssignment", 'String'>;
    readonly teacherMembershipId: Prisma.FieldRef<"TeacherSectionAssignment", 'String'>;
    readonly sectionId: Prisma.FieldRef<"TeacherSectionAssignment", 'String'>;
    readonly subjectName: Prisma.FieldRef<"TeacherSectionAssignment", 'String'>;
    readonly isClassTeacher: Prisma.FieldRef<"TeacherSectionAssignment", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"TeacherSectionAssignment", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"TeacherSectionAssignment", 'DateTime'>;
}
export type TeacherSectionAssignmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TeacherSectionAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.TeacherSectionAssignmentOmit<ExtArgs> | null;
    include?: Prisma.TeacherSectionAssignmentInclude<ExtArgs> | null;
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
};
export type TeacherSectionAssignmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TeacherSectionAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.TeacherSectionAssignmentOmit<ExtArgs> | null;
    include?: Prisma.TeacherSectionAssignmentInclude<ExtArgs> | null;
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
};
export type TeacherSectionAssignmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type TeacherSectionAssignmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type TeacherSectionAssignmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type TeacherSectionAssignmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TeacherSectionAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.TeacherSectionAssignmentOmit<ExtArgs> | null;
    include?: Prisma.TeacherSectionAssignmentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateInput, Prisma.TeacherSectionAssignmentUncheckedCreateInput>;
};
export type TeacherSectionAssignmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.TeacherSectionAssignmentCreateManyInput | Prisma.TeacherSectionAssignmentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type TeacherSectionAssignmentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TeacherSectionAssignmentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TeacherSectionAssignmentOmit<ExtArgs> | null;
    data: Prisma.TeacherSectionAssignmentCreateManyInput | Prisma.TeacherSectionAssignmentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.TeacherSectionAssignmentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type TeacherSectionAssignmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TeacherSectionAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.TeacherSectionAssignmentOmit<ExtArgs> | null;
    include?: Prisma.TeacherSectionAssignmentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateInput, Prisma.TeacherSectionAssignmentUncheckedUpdateInput>;
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
};
export type TeacherSectionAssignmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateManyMutationInput, Prisma.TeacherSectionAssignmentUncheckedUpdateManyInput>;
    where?: Prisma.TeacherSectionAssignmentWhereInput;
    limit?: number;
};
export type TeacherSectionAssignmentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TeacherSectionAssignmentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TeacherSectionAssignmentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateManyMutationInput, Prisma.TeacherSectionAssignmentUncheckedUpdateManyInput>;
    where?: Prisma.TeacherSectionAssignmentWhereInput;
    limit?: number;
    include?: Prisma.TeacherSectionAssignmentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type TeacherSectionAssignmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TeacherSectionAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.TeacherSectionAssignmentOmit<ExtArgs> | null;
    include?: Prisma.TeacherSectionAssignmentInclude<ExtArgs> | null;
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeacherSectionAssignmentCreateInput, Prisma.TeacherSectionAssignmentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.TeacherSectionAssignmentUpdateInput, Prisma.TeacherSectionAssignmentUncheckedUpdateInput>;
};
export type TeacherSectionAssignmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TeacherSectionAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.TeacherSectionAssignmentOmit<ExtArgs> | null;
    include?: Prisma.TeacherSectionAssignmentInclude<ExtArgs> | null;
    where: Prisma.TeacherSectionAssignmentWhereUniqueInput;
};
export type TeacherSectionAssignmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeacherSectionAssignmentWhereInput;
    limit?: number;
};
export type TeacherSectionAssignmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TeacherSectionAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.TeacherSectionAssignmentOmit<ExtArgs> | null;
    include?: Prisma.TeacherSectionAssignmentInclude<ExtArgs> | null;
};
