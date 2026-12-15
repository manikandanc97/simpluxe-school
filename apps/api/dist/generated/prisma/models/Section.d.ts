import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SectionModel = runtime.Types.Result.DefaultSelection<Prisma.$SectionPayload>;
export type AggregateSection = {
    _count: SectionCountAggregateOutputType | null;
    _avg: SectionAvgAggregateOutputType | null;
    _sum: SectionSumAggregateOutputType | null;
    _min: SectionMinAggregateOutputType | null;
    _max: SectionMaxAggregateOutputType | null;
};
export type SectionAvgAggregateOutputType = {
    capacity: number | null;
};
export type SectionSumAggregateOutputType = {
    capacity: number | null;
};
export type SectionMinAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    academicYearId: string | null;
    classId: string | null;
    name: string | null;
    capacity: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SectionMaxAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    academicYearId: string | null;
    classId: string | null;
    name: string | null;
    capacity: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SectionCountAggregateOutputType = {
    id: number;
    schoolId: number;
    academicYearId: number;
    classId: number;
    name: number;
    capacity: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SectionAvgAggregateInputType = {
    capacity?: true;
};
export type SectionSumAggregateInputType = {
    capacity?: true;
};
export type SectionMinAggregateInputType = {
    id?: true;
    schoolId?: true;
    academicYearId?: true;
    classId?: true;
    name?: true;
    capacity?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SectionMaxAggregateInputType = {
    id?: true;
    schoolId?: true;
    academicYearId?: true;
    classId?: true;
    name?: true;
    capacity?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SectionCountAggregateInputType = {
    id?: true;
    schoolId?: true;
    academicYearId?: true;
    classId?: true;
    name?: true;
    capacity?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SectionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SectionWhereInput;
    orderBy?: Prisma.SectionOrderByWithRelationInput | Prisma.SectionOrderByWithRelationInput[];
    cursor?: Prisma.SectionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SectionCountAggregateInputType;
    _avg?: SectionAvgAggregateInputType;
    _sum?: SectionSumAggregateInputType;
    _min?: SectionMinAggregateInputType;
    _max?: SectionMaxAggregateInputType;
};
export type GetSectionAggregateType<T extends SectionAggregateArgs> = {
    [P in keyof T & keyof AggregateSection]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSection[P]> : Prisma.GetScalarType<T[P], AggregateSection[P]>;
};
export type SectionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SectionWhereInput;
    orderBy?: Prisma.SectionOrderByWithAggregationInput | Prisma.SectionOrderByWithAggregationInput[];
    by: Prisma.SectionScalarFieldEnum[] | Prisma.SectionScalarFieldEnum;
    having?: Prisma.SectionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SectionCountAggregateInputType | true;
    _avg?: SectionAvgAggregateInputType;
    _sum?: SectionSumAggregateInputType;
    _min?: SectionMinAggregateInputType;
    _max?: SectionMaxAggregateInputType;
};
export type SectionGroupByOutputType = {
    id: string;
    schoolId: string;
    academicYearId: string;
    classId: string;
    name: string;
    capacity: number | null;
    createdAt: Date;
    updatedAt: Date;
    _count: SectionCountAggregateOutputType | null;
    _avg: SectionAvgAggregateOutputType | null;
    _sum: SectionSumAggregateOutputType | null;
    _min: SectionMinAggregateOutputType | null;
    _max: SectionMaxAggregateOutputType | null;
};
export type GetSectionGroupByPayload<T extends SectionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SectionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SectionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SectionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SectionGroupByOutputType[P]>;
}>>;
export type SectionWhereInput = {
    AND?: Prisma.SectionWhereInput | Prisma.SectionWhereInput[];
    OR?: Prisma.SectionWhereInput[];
    NOT?: Prisma.SectionWhereInput | Prisma.SectionWhereInput[];
    id?: Prisma.UuidFilter<"Section"> | string;
    schoolId?: Prisma.UuidFilter<"Section"> | string;
    academicYearId?: Prisma.UuidFilter<"Section"> | string;
    classId?: Prisma.UuidFilter<"Section"> | string;
    name?: Prisma.StringFilter<"Section"> | string;
    capacity?: Prisma.IntNullableFilter<"Section"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"Section"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Section"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    academicYear?: Prisma.XOR<Prisma.AcademicYearScalarRelationFilter, Prisma.AcademicYearWhereInput>;
    class?: Prisma.XOR<Prisma.ClassScalarRelationFilter, Prisma.ClassWhereInput>;
    enrollments?: Prisma.StudentEnrollmentListRelationFilter;
    teacherAssignments?: Prisma.TeacherSectionAssignmentListRelationFilter;
};
export type SectionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    academicYearId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    capacity?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    school?: Prisma.SchoolOrderByWithRelationInput;
    academicYear?: Prisma.AcademicYearOrderByWithRelationInput;
    class?: Prisma.ClassOrderByWithRelationInput;
    enrollments?: Prisma.StudentEnrollmentOrderByRelationAggregateInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentOrderByRelationAggregateInput;
};
export type SectionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    schoolId_id?: Prisma.SectionSchoolIdIdCompoundUniqueInput;
    schoolId_academicYearId_id?: Prisma.SectionSchoolIdAcademicYearIdIdCompoundUniqueInput;
    schoolId_academicYearId_classId_name?: Prisma.SectionSchoolIdAcademicYearIdClassIdNameCompoundUniqueInput;
    AND?: Prisma.SectionWhereInput | Prisma.SectionWhereInput[];
    OR?: Prisma.SectionWhereInput[];
    NOT?: Prisma.SectionWhereInput | Prisma.SectionWhereInput[];
    schoolId?: Prisma.UuidFilter<"Section"> | string;
    academicYearId?: Prisma.UuidFilter<"Section"> | string;
    classId?: Prisma.UuidFilter<"Section"> | string;
    name?: Prisma.StringFilter<"Section"> | string;
    capacity?: Prisma.IntNullableFilter<"Section"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"Section"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Section"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    academicYear?: Prisma.XOR<Prisma.AcademicYearScalarRelationFilter, Prisma.AcademicYearWhereInput>;
    class?: Prisma.XOR<Prisma.ClassScalarRelationFilter, Prisma.ClassWhereInput>;
    enrollments?: Prisma.StudentEnrollmentListRelationFilter;
    teacherAssignments?: Prisma.TeacherSectionAssignmentListRelationFilter;
}, "id" | "schoolId_id" | "schoolId_academicYearId_id" | "schoolId_academicYearId_classId_name">;
export type SectionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    academicYearId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    capacity?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SectionCountOrderByAggregateInput;
    _avg?: Prisma.SectionAvgOrderByAggregateInput;
    _max?: Prisma.SectionMaxOrderByAggregateInput;
    _min?: Prisma.SectionMinOrderByAggregateInput;
    _sum?: Prisma.SectionSumOrderByAggregateInput;
};
export type SectionScalarWhereWithAggregatesInput = {
    AND?: Prisma.SectionScalarWhereWithAggregatesInput | Prisma.SectionScalarWhereWithAggregatesInput[];
    OR?: Prisma.SectionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SectionScalarWhereWithAggregatesInput | Prisma.SectionScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Section"> | string;
    schoolId?: Prisma.UuidWithAggregatesFilter<"Section"> | string;
    academicYearId?: Prisma.UuidWithAggregatesFilter<"Section"> | string;
    classId?: Prisma.UuidWithAggregatesFilter<"Section"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Section"> | string;
    capacity?: Prisma.IntNullableWithAggregatesFilter<"Section"> | number | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Section"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Section"> | Date | string;
};
export type SectionCreateInput = {
    id?: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutSectionsInput;
    academicYear: Prisma.AcademicYearCreateNestedOneWithoutSectionsInput;
    class: Prisma.ClassCreateNestedOneWithoutSectionsInput;
    enrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutSectionInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentCreateNestedManyWithoutSectionInput;
};
export type SectionUncheckedCreateInput = {
    id?: string;
    schoolId: string;
    academicYearId: string;
    classId: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutSectionInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedCreateNestedManyWithoutSectionInput;
};
export type SectionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutSectionsNestedInput;
    academicYear?: Prisma.AcademicYearUpdateOneRequiredWithoutSectionsNestedInput;
    class?: Prisma.ClassUpdateOneRequiredWithoutSectionsNestedInput;
    enrollments?: Prisma.StudentEnrollmentUpdateManyWithoutSectionNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUpdateManyWithoutSectionNestedInput;
};
export type SectionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    classId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutSectionNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutSectionNestedInput;
};
export type SectionCreateManyInput = {
    id?: string;
    schoolId: string;
    academicYearId: string;
    classId: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SectionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SectionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    classId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SectionListRelationFilter = {
    every?: Prisma.SectionWhereInput;
    some?: Prisma.SectionWhereInput;
    none?: Prisma.SectionWhereInput;
};
export type SectionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SectionSchoolIdIdCompoundUniqueInput = {
    schoolId: string;
    id: string;
};
export type SectionSchoolIdAcademicYearIdIdCompoundUniqueInput = {
    schoolId: string;
    academicYearId: string;
    id: string;
};
export type SectionSchoolIdAcademicYearIdClassIdNameCompoundUniqueInput = {
    schoolId: string;
    academicYearId: string;
    classId: string;
    name: string;
};
export type SectionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    academicYearId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    capacity?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SectionAvgOrderByAggregateInput = {
    capacity?: Prisma.SortOrder;
};
export type SectionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    academicYearId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    capacity?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SectionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    academicYearId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    capacity?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SectionSumOrderByAggregateInput = {
    capacity?: Prisma.SortOrder;
};
export type SectionScalarRelationFilter = {
    is?: Prisma.SectionWhereInput;
    isNot?: Prisma.SectionWhereInput;
};
export type SectionCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutSchoolInput, Prisma.SectionUncheckedCreateWithoutSchoolInput> | Prisma.SectionCreateWithoutSchoolInput[] | Prisma.SectionUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutSchoolInput | Prisma.SectionCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.SectionCreateManySchoolInputEnvelope;
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
};
export type SectionUncheckedCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutSchoolInput, Prisma.SectionUncheckedCreateWithoutSchoolInput> | Prisma.SectionCreateWithoutSchoolInput[] | Prisma.SectionUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutSchoolInput | Prisma.SectionCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.SectionCreateManySchoolInputEnvelope;
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
};
export type SectionUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutSchoolInput, Prisma.SectionUncheckedCreateWithoutSchoolInput> | Prisma.SectionCreateWithoutSchoolInput[] | Prisma.SectionUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutSchoolInput | Prisma.SectionCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.SectionUpsertWithWhereUniqueWithoutSchoolInput | Prisma.SectionUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.SectionCreateManySchoolInputEnvelope;
    set?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    disconnect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    delete?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    update?: Prisma.SectionUpdateWithWhereUniqueWithoutSchoolInput | Prisma.SectionUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.SectionUpdateManyWithWhereWithoutSchoolInput | Prisma.SectionUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.SectionScalarWhereInput | Prisma.SectionScalarWhereInput[];
};
export type SectionUncheckedUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutSchoolInput, Prisma.SectionUncheckedCreateWithoutSchoolInput> | Prisma.SectionCreateWithoutSchoolInput[] | Prisma.SectionUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutSchoolInput | Prisma.SectionCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.SectionUpsertWithWhereUniqueWithoutSchoolInput | Prisma.SectionUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.SectionCreateManySchoolInputEnvelope;
    set?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    disconnect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    delete?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    update?: Prisma.SectionUpdateWithWhereUniqueWithoutSchoolInput | Prisma.SectionUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.SectionUpdateManyWithWhereWithoutSchoolInput | Prisma.SectionUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.SectionScalarWhereInput | Prisma.SectionScalarWhereInput[];
};
export type SectionCreateNestedManyWithoutAcademicYearInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutAcademicYearInput, Prisma.SectionUncheckedCreateWithoutAcademicYearInput> | Prisma.SectionCreateWithoutAcademicYearInput[] | Prisma.SectionUncheckedCreateWithoutAcademicYearInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutAcademicYearInput | Prisma.SectionCreateOrConnectWithoutAcademicYearInput[];
    createMany?: Prisma.SectionCreateManyAcademicYearInputEnvelope;
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
};
export type SectionUncheckedCreateNestedManyWithoutAcademicYearInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutAcademicYearInput, Prisma.SectionUncheckedCreateWithoutAcademicYearInput> | Prisma.SectionCreateWithoutAcademicYearInput[] | Prisma.SectionUncheckedCreateWithoutAcademicYearInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutAcademicYearInput | Prisma.SectionCreateOrConnectWithoutAcademicYearInput[];
    createMany?: Prisma.SectionCreateManyAcademicYearInputEnvelope;
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
};
export type SectionUpdateManyWithoutAcademicYearNestedInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutAcademicYearInput, Prisma.SectionUncheckedCreateWithoutAcademicYearInput> | Prisma.SectionCreateWithoutAcademicYearInput[] | Prisma.SectionUncheckedCreateWithoutAcademicYearInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutAcademicYearInput | Prisma.SectionCreateOrConnectWithoutAcademicYearInput[];
    upsert?: Prisma.SectionUpsertWithWhereUniqueWithoutAcademicYearInput | Prisma.SectionUpsertWithWhereUniqueWithoutAcademicYearInput[];
    createMany?: Prisma.SectionCreateManyAcademicYearInputEnvelope;
    set?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    disconnect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    delete?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    update?: Prisma.SectionUpdateWithWhereUniqueWithoutAcademicYearInput | Prisma.SectionUpdateWithWhereUniqueWithoutAcademicYearInput[];
    updateMany?: Prisma.SectionUpdateManyWithWhereWithoutAcademicYearInput | Prisma.SectionUpdateManyWithWhereWithoutAcademicYearInput[];
    deleteMany?: Prisma.SectionScalarWhereInput | Prisma.SectionScalarWhereInput[];
};
export type SectionUncheckedUpdateManyWithoutAcademicYearNestedInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutAcademicYearInput, Prisma.SectionUncheckedCreateWithoutAcademicYearInput> | Prisma.SectionCreateWithoutAcademicYearInput[] | Prisma.SectionUncheckedCreateWithoutAcademicYearInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutAcademicYearInput | Prisma.SectionCreateOrConnectWithoutAcademicYearInput[];
    upsert?: Prisma.SectionUpsertWithWhereUniqueWithoutAcademicYearInput | Prisma.SectionUpsertWithWhereUniqueWithoutAcademicYearInput[];
    createMany?: Prisma.SectionCreateManyAcademicYearInputEnvelope;
    set?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    disconnect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    delete?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    update?: Prisma.SectionUpdateWithWhereUniqueWithoutAcademicYearInput | Prisma.SectionUpdateWithWhereUniqueWithoutAcademicYearInput[];
    updateMany?: Prisma.SectionUpdateManyWithWhereWithoutAcademicYearInput | Prisma.SectionUpdateManyWithWhereWithoutAcademicYearInput[];
    deleteMany?: Prisma.SectionScalarWhereInput | Prisma.SectionScalarWhereInput[];
};
export type SectionCreateNestedManyWithoutClassInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutClassInput, Prisma.SectionUncheckedCreateWithoutClassInput> | Prisma.SectionCreateWithoutClassInput[] | Prisma.SectionUncheckedCreateWithoutClassInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutClassInput | Prisma.SectionCreateOrConnectWithoutClassInput[];
    createMany?: Prisma.SectionCreateManyClassInputEnvelope;
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
};
export type SectionUncheckedCreateNestedManyWithoutClassInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutClassInput, Prisma.SectionUncheckedCreateWithoutClassInput> | Prisma.SectionCreateWithoutClassInput[] | Prisma.SectionUncheckedCreateWithoutClassInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutClassInput | Prisma.SectionCreateOrConnectWithoutClassInput[];
    createMany?: Prisma.SectionCreateManyClassInputEnvelope;
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
};
export type SectionUpdateManyWithoutClassNestedInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutClassInput, Prisma.SectionUncheckedCreateWithoutClassInput> | Prisma.SectionCreateWithoutClassInput[] | Prisma.SectionUncheckedCreateWithoutClassInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutClassInput | Prisma.SectionCreateOrConnectWithoutClassInput[];
    upsert?: Prisma.SectionUpsertWithWhereUniqueWithoutClassInput | Prisma.SectionUpsertWithWhereUniqueWithoutClassInput[];
    createMany?: Prisma.SectionCreateManyClassInputEnvelope;
    set?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    disconnect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    delete?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    update?: Prisma.SectionUpdateWithWhereUniqueWithoutClassInput | Prisma.SectionUpdateWithWhereUniqueWithoutClassInput[];
    updateMany?: Prisma.SectionUpdateManyWithWhereWithoutClassInput | Prisma.SectionUpdateManyWithWhereWithoutClassInput[];
    deleteMany?: Prisma.SectionScalarWhereInput | Prisma.SectionScalarWhereInput[];
};
export type SectionUncheckedUpdateManyWithoutClassNestedInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutClassInput, Prisma.SectionUncheckedCreateWithoutClassInput> | Prisma.SectionCreateWithoutClassInput[] | Prisma.SectionUncheckedCreateWithoutClassInput[];
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutClassInput | Prisma.SectionCreateOrConnectWithoutClassInput[];
    upsert?: Prisma.SectionUpsertWithWhereUniqueWithoutClassInput | Prisma.SectionUpsertWithWhereUniqueWithoutClassInput[];
    createMany?: Prisma.SectionCreateManyClassInputEnvelope;
    set?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    disconnect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    delete?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    connect?: Prisma.SectionWhereUniqueInput | Prisma.SectionWhereUniqueInput[];
    update?: Prisma.SectionUpdateWithWhereUniqueWithoutClassInput | Prisma.SectionUpdateWithWhereUniqueWithoutClassInput[];
    updateMany?: Prisma.SectionUpdateManyWithWhereWithoutClassInput | Prisma.SectionUpdateManyWithWhereWithoutClassInput[];
    deleteMany?: Prisma.SectionScalarWhereInput | Prisma.SectionScalarWhereInput[];
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type SectionCreateNestedOneWithoutEnrollmentsInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutEnrollmentsInput, Prisma.SectionUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutEnrollmentsInput;
    connect?: Prisma.SectionWhereUniqueInput;
};
export type SectionUpdateOneRequiredWithoutEnrollmentsNestedInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutEnrollmentsInput, Prisma.SectionUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutEnrollmentsInput;
    upsert?: Prisma.SectionUpsertWithoutEnrollmentsInput;
    connect?: Prisma.SectionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SectionUpdateToOneWithWhereWithoutEnrollmentsInput, Prisma.SectionUpdateWithoutEnrollmentsInput>, Prisma.SectionUncheckedUpdateWithoutEnrollmentsInput>;
};
export type SectionCreateNestedOneWithoutTeacherAssignmentsInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutTeacherAssignmentsInput, Prisma.SectionUncheckedCreateWithoutTeacherAssignmentsInput>;
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutTeacherAssignmentsInput;
    connect?: Prisma.SectionWhereUniqueInput;
};
export type SectionUpdateOneRequiredWithoutTeacherAssignmentsNestedInput = {
    create?: Prisma.XOR<Prisma.SectionCreateWithoutTeacherAssignmentsInput, Prisma.SectionUncheckedCreateWithoutTeacherAssignmentsInput>;
    connectOrCreate?: Prisma.SectionCreateOrConnectWithoutTeacherAssignmentsInput;
    upsert?: Prisma.SectionUpsertWithoutTeacherAssignmentsInput;
    connect?: Prisma.SectionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SectionUpdateToOneWithWhereWithoutTeacherAssignmentsInput, Prisma.SectionUpdateWithoutTeacherAssignmentsInput>, Prisma.SectionUncheckedUpdateWithoutTeacherAssignmentsInput>;
};
export type SectionCreateWithoutSchoolInput = {
    id?: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    academicYear: Prisma.AcademicYearCreateNestedOneWithoutSectionsInput;
    class: Prisma.ClassCreateNestedOneWithoutSectionsInput;
    enrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutSectionInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentCreateNestedManyWithoutSectionInput;
};
export type SectionUncheckedCreateWithoutSchoolInput = {
    id?: string;
    academicYearId: string;
    classId: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutSectionInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedCreateNestedManyWithoutSectionInput;
};
export type SectionCreateOrConnectWithoutSchoolInput = {
    where: Prisma.SectionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SectionCreateWithoutSchoolInput, Prisma.SectionUncheckedCreateWithoutSchoolInput>;
};
export type SectionCreateManySchoolInputEnvelope = {
    data: Prisma.SectionCreateManySchoolInput | Prisma.SectionCreateManySchoolInput[];
    skipDuplicates?: boolean;
};
export type SectionUpsertWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.SectionWhereUniqueInput;
    update: Prisma.XOR<Prisma.SectionUpdateWithoutSchoolInput, Prisma.SectionUncheckedUpdateWithoutSchoolInput>;
    create: Prisma.XOR<Prisma.SectionCreateWithoutSchoolInput, Prisma.SectionUncheckedCreateWithoutSchoolInput>;
};
export type SectionUpdateWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.SectionWhereUniqueInput;
    data: Prisma.XOR<Prisma.SectionUpdateWithoutSchoolInput, Prisma.SectionUncheckedUpdateWithoutSchoolInput>;
};
export type SectionUpdateManyWithWhereWithoutSchoolInput = {
    where: Prisma.SectionScalarWhereInput;
    data: Prisma.XOR<Prisma.SectionUpdateManyMutationInput, Prisma.SectionUncheckedUpdateManyWithoutSchoolInput>;
};
export type SectionScalarWhereInput = {
    AND?: Prisma.SectionScalarWhereInput | Prisma.SectionScalarWhereInput[];
    OR?: Prisma.SectionScalarWhereInput[];
    NOT?: Prisma.SectionScalarWhereInput | Prisma.SectionScalarWhereInput[];
    id?: Prisma.UuidFilter<"Section"> | string;
    schoolId?: Prisma.UuidFilter<"Section"> | string;
    academicYearId?: Prisma.UuidFilter<"Section"> | string;
    classId?: Prisma.UuidFilter<"Section"> | string;
    name?: Prisma.StringFilter<"Section"> | string;
    capacity?: Prisma.IntNullableFilter<"Section"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"Section"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Section"> | Date | string;
};
export type SectionCreateWithoutAcademicYearInput = {
    id?: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutSectionsInput;
    class: Prisma.ClassCreateNestedOneWithoutSectionsInput;
    enrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutSectionInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentCreateNestedManyWithoutSectionInput;
};
export type SectionUncheckedCreateWithoutAcademicYearInput = {
    id?: string;
    classId: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutSectionInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedCreateNestedManyWithoutSectionInput;
};
export type SectionCreateOrConnectWithoutAcademicYearInput = {
    where: Prisma.SectionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SectionCreateWithoutAcademicYearInput, Prisma.SectionUncheckedCreateWithoutAcademicYearInput>;
};
export type SectionCreateManyAcademicYearInputEnvelope = {
    data: Prisma.SectionCreateManyAcademicYearInput | Prisma.SectionCreateManyAcademicYearInput[];
    skipDuplicates?: boolean;
};
export type SectionUpsertWithWhereUniqueWithoutAcademicYearInput = {
    where: Prisma.SectionWhereUniqueInput;
    update: Prisma.XOR<Prisma.SectionUpdateWithoutAcademicYearInput, Prisma.SectionUncheckedUpdateWithoutAcademicYearInput>;
    create: Prisma.XOR<Prisma.SectionCreateWithoutAcademicYearInput, Prisma.SectionUncheckedCreateWithoutAcademicYearInput>;
};
export type SectionUpdateWithWhereUniqueWithoutAcademicYearInput = {
    where: Prisma.SectionWhereUniqueInput;
    data: Prisma.XOR<Prisma.SectionUpdateWithoutAcademicYearInput, Prisma.SectionUncheckedUpdateWithoutAcademicYearInput>;
};
export type SectionUpdateManyWithWhereWithoutAcademicYearInput = {
    where: Prisma.SectionScalarWhereInput;
    data: Prisma.XOR<Prisma.SectionUpdateManyMutationInput, Prisma.SectionUncheckedUpdateManyWithoutAcademicYearInput>;
};
export type SectionCreateWithoutClassInput = {
    id?: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutSectionsInput;
    academicYear: Prisma.AcademicYearCreateNestedOneWithoutSectionsInput;
    enrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutSectionInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentCreateNestedManyWithoutSectionInput;
};
export type SectionUncheckedCreateWithoutClassInput = {
    id?: string;
    academicYearId: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutSectionInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedCreateNestedManyWithoutSectionInput;
};
export type SectionCreateOrConnectWithoutClassInput = {
    where: Prisma.SectionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SectionCreateWithoutClassInput, Prisma.SectionUncheckedCreateWithoutClassInput>;
};
export type SectionCreateManyClassInputEnvelope = {
    data: Prisma.SectionCreateManyClassInput | Prisma.SectionCreateManyClassInput[];
    skipDuplicates?: boolean;
};
export type SectionUpsertWithWhereUniqueWithoutClassInput = {
    where: Prisma.SectionWhereUniqueInput;
    update: Prisma.XOR<Prisma.SectionUpdateWithoutClassInput, Prisma.SectionUncheckedUpdateWithoutClassInput>;
    create: Prisma.XOR<Prisma.SectionCreateWithoutClassInput, Prisma.SectionUncheckedCreateWithoutClassInput>;
};
export type SectionUpdateWithWhereUniqueWithoutClassInput = {
    where: Prisma.SectionWhereUniqueInput;
    data: Prisma.XOR<Prisma.SectionUpdateWithoutClassInput, Prisma.SectionUncheckedUpdateWithoutClassInput>;
};
export type SectionUpdateManyWithWhereWithoutClassInput = {
    where: Prisma.SectionScalarWhereInput;
    data: Prisma.XOR<Prisma.SectionUpdateManyMutationInput, Prisma.SectionUncheckedUpdateManyWithoutClassInput>;
};
export type SectionCreateWithoutEnrollmentsInput = {
    id?: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutSectionsInput;
    academicYear: Prisma.AcademicYearCreateNestedOneWithoutSectionsInput;
    class: Prisma.ClassCreateNestedOneWithoutSectionsInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentCreateNestedManyWithoutSectionInput;
};
export type SectionUncheckedCreateWithoutEnrollmentsInput = {
    id?: string;
    schoolId: string;
    academicYearId: string;
    classId: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedCreateNestedManyWithoutSectionInput;
};
export type SectionCreateOrConnectWithoutEnrollmentsInput = {
    where: Prisma.SectionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SectionCreateWithoutEnrollmentsInput, Prisma.SectionUncheckedCreateWithoutEnrollmentsInput>;
};
export type SectionUpsertWithoutEnrollmentsInput = {
    update: Prisma.XOR<Prisma.SectionUpdateWithoutEnrollmentsInput, Prisma.SectionUncheckedUpdateWithoutEnrollmentsInput>;
    create: Prisma.XOR<Prisma.SectionCreateWithoutEnrollmentsInput, Prisma.SectionUncheckedCreateWithoutEnrollmentsInput>;
    where?: Prisma.SectionWhereInput;
};
export type SectionUpdateToOneWithWhereWithoutEnrollmentsInput = {
    where?: Prisma.SectionWhereInput;
    data: Prisma.XOR<Prisma.SectionUpdateWithoutEnrollmentsInput, Prisma.SectionUncheckedUpdateWithoutEnrollmentsInput>;
};
export type SectionUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutSectionsNestedInput;
    academicYear?: Prisma.AcademicYearUpdateOneRequiredWithoutSectionsNestedInput;
    class?: Prisma.ClassUpdateOneRequiredWithoutSectionsNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUpdateManyWithoutSectionNestedInput;
};
export type SectionUncheckedUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    classId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutSectionNestedInput;
};
export type SectionCreateWithoutTeacherAssignmentsInput = {
    id?: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutSectionsInput;
    academicYear: Prisma.AcademicYearCreateNestedOneWithoutSectionsInput;
    class: Prisma.ClassCreateNestedOneWithoutSectionsInput;
    enrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutSectionInput;
};
export type SectionUncheckedCreateWithoutTeacherAssignmentsInput = {
    id?: string;
    schoolId: string;
    academicYearId: string;
    classId: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutSectionInput;
};
export type SectionCreateOrConnectWithoutTeacherAssignmentsInput = {
    where: Prisma.SectionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SectionCreateWithoutTeacherAssignmentsInput, Prisma.SectionUncheckedCreateWithoutTeacherAssignmentsInput>;
};
export type SectionUpsertWithoutTeacherAssignmentsInput = {
    update: Prisma.XOR<Prisma.SectionUpdateWithoutTeacherAssignmentsInput, Prisma.SectionUncheckedUpdateWithoutTeacherAssignmentsInput>;
    create: Prisma.XOR<Prisma.SectionCreateWithoutTeacherAssignmentsInput, Prisma.SectionUncheckedCreateWithoutTeacherAssignmentsInput>;
    where?: Prisma.SectionWhereInput;
};
export type SectionUpdateToOneWithWhereWithoutTeacherAssignmentsInput = {
    where?: Prisma.SectionWhereInput;
    data: Prisma.XOR<Prisma.SectionUpdateWithoutTeacherAssignmentsInput, Prisma.SectionUncheckedUpdateWithoutTeacherAssignmentsInput>;
};
export type SectionUpdateWithoutTeacherAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutSectionsNestedInput;
    academicYear?: Prisma.AcademicYearUpdateOneRequiredWithoutSectionsNestedInput;
    class?: Prisma.ClassUpdateOneRequiredWithoutSectionsNestedInput;
    enrollments?: Prisma.StudentEnrollmentUpdateManyWithoutSectionNestedInput;
};
export type SectionUncheckedUpdateWithoutTeacherAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    classId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutSectionNestedInput;
};
export type SectionCreateManySchoolInput = {
    id?: string;
    academicYearId: string;
    classId: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SectionUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    academicYear?: Prisma.AcademicYearUpdateOneRequiredWithoutSectionsNestedInput;
    class?: Prisma.ClassUpdateOneRequiredWithoutSectionsNestedInput;
    enrollments?: Prisma.StudentEnrollmentUpdateManyWithoutSectionNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUpdateManyWithoutSectionNestedInput;
};
export type SectionUncheckedUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    classId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutSectionNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutSectionNestedInput;
};
export type SectionUncheckedUpdateManyWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    classId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SectionCreateManyAcademicYearInput = {
    id?: string;
    classId: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SectionUpdateWithoutAcademicYearInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutSectionsNestedInput;
    class?: Prisma.ClassUpdateOneRequiredWithoutSectionsNestedInput;
    enrollments?: Prisma.StudentEnrollmentUpdateManyWithoutSectionNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUpdateManyWithoutSectionNestedInput;
};
export type SectionUncheckedUpdateWithoutAcademicYearInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    classId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutSectionNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutSectionNestedInput;
};
export type SectionUncheckedUpdateManyWithoutAcademicYearInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    classId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SectionCreateManyClassInput = {
    id?: string;
    academicYearId: string;
    name: string;
    capacity?: number | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SectionUpdateWithoutClassInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutSectionsNestedInput;
    academicYear?: Prisma.AcademicYearUpdateOneRequiredWithoutSectionsNestedInput;
    enrollments?: Prisma.StudentEnrollmentUpdateManyWithoutSectionNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUpdateManyWithoutSectionNestedInput;
};
export type SectionUncheckedUpdateWithoutClassInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutSectionNestedInput;
    teacherAssignments?: Prisma.TeacherSectionAssignmentUncheckedUpdateManyWithoutSectionNestedInput;
};
export type SectionUncheckedUpdateManyWithoutClassInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    capacity?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SectionCountOutputType = {
    enrollments: number;
    teacherAssignments: number;
};
export type SectionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    enrollments?: boolean | SectionCountOutputTypeCountEnrollmentsArgs;
    teacherAssignments?: boolean | SectionCountOutputTypeCountTeacherAssignmentsArgs;
};
export type SectionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionCountOutputTypeSelect<ExtArgs> | null;
};
export type SectionCountOutputTypeCountEnrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentEnrollmentWhereInput;
};
export type SectionCountOutputTypeCountTeacherAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeacherSectionAssignmentWhereInput;
};
export type SectionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    academicYearId?: boolean;
    classId?: boolean;
    name?: boolean;
    capacity?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    class?: boolean | Prisma.ClassDefaultArgs<ExtArgs>;
    enrollments?: boolean | Prisma.Section$enrollmentsArgs<ExtArgs>;
    teacherAssignments?: boolean | Prisma.Section$teacherAssignmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.SectionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["section"]>;
export type SectionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    academicYearId?: boolean;
    classId?: boolean;
    name?: boolean;
    capacity?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    class?: boolean | Prisma.ClassDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["section"]>;
export type SectionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    academicYearId?: boolean;
    classId?: boolean;
    name?: boolean;
    capacity?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    class?: boolean | Prisma.ClassDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["section"]>;
export type SectionSelectScalar = {
    id?: boolean;
    schoolId?: boolean;
    academicYearId?: boolean;
    classId?: boolean;
    name?: boolean;
    capacity?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SectionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "schoolId" | "academicYearId" | "classId" | "name" | "capacity" | "createdAt" | "updatedAt", ExtArgs["result"]["section"]>;
export type SectionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    class?: boolean | Prisma.ClassDefaultArgs<ExtArgs>;
    enrollments?: boolean | Prisma.Section$enrollmentsArgs<ExtArgs>;
    teacherAssignments?: boolean | Prisma.Section$teacherAssignmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.SectionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SectionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    class?: boolean | Prisma.ClassDefaultArgs<ExtArgs>;
};
export type SectionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    class?: boolean | Prisma.ClassDefaultArgs<ExtArgs>;
};
export type $SectionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Section";
    objects: {
        school: Prisma.$SchoolPayload<ExtArgs>;
        academicYear: Prisma.$AcademicYearPayload<ExtArgs>;
        class: Prisma.$ClassPayload<ExtArgs>;
        enrollments: Prisma.$StudentEnrollmentPayload<ExtArgs>[];
        teacherAssignments: Prisma.$TeacherSectionAssignmentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        schoolId: string;
        academicYearId: string;
        classId: string;
        name: string;
        capacity: number | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["section"]>;
    composites: {};
};
export type SectionGetPayload<S extends boolean | null | undefined | SectionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SectionPayload, S>;
export type SectionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SectionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SectionCountAggregateInputType | true;
};
export interface SectionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Section'];
        meta: {
            name: 'Section';
        };
    };
    findUnique<T extends SectionFindUniqueArgs>(args: Prisma.SelectSubset<T, SectionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SectionClient<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SectionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SectionClient<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SectionFindFirstArgs>(args?: Prisma.SelectSubset<T, SectionFindFirstArgs<ExtArgs>>): Prisma.Prisma__SectionClient<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SectionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SectionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SectionClient<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SectionFindManyArgs>(args?: Prisma.SelectSubset<T, SectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SectionCreateArgs>(args: Prisma.SelectSubset<T, SectionCreateArgs<ExtArgs>>): Prisma.Prisma__SectionClient<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SectionCreateManyArgs>(args?: Prisma.SelectSubset<T, SectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SectionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SectionDeleteArgs>(args: Prisma.SelectSubset<T, SectionDeleteArgs<ExtArgs>>): Prisma.Prisma__SectionClient<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SectionUpdateArgs>(args: Prisma.SelectSubset<T, SectionUpdateArgs<ExtArgs>>): Prisma.Prisma__SectionClient<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SectionDeleteManyArgs>(args?: Prisma.SelectSubset<T, SectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SectionUpdateManyArgs>(args: Prisma.SelectSubset<T, SectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SectionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SectionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SectionUpsertArgs>(args: Prisma.SelectSubset<T, SectionUpsertArgs<ExtArgs>>): Prisma.Prisma__SectionClient<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SectionCountArgs>(args?: Prisma.Subset<T, SectionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SectionCountAggregateOutputType> : number>;
    aggregate<T extends SectionAggregateArgs>(args: Prisma.Subset<T, SectionAggregateArgs>): Prisma.PrismaPromise<GetSectionAggregateType<T>>;
    groupBy<T extends SectionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SectionGroupByArgs['orderBy'];
    } : {
        orderBy?: SectionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SectionFieldRefs;
}
export interface Prisma__SectionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    school<T extends Prisma.SchoolDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolDefaultArgs<ExtArgs>>): Prisma.Prisma__SchoolClient<runtime.Types.Result.GetResult<Prisma.$SchoolPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    academicYear<T extends Prisma.AcademicYearDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AcademicYearDefaultArgs<ExtArgs>>): Prisma.Prisma__AcademicYearClient<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    class<T extends Prisma.ClassDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ClassDefaultArgs<ExtArgs>>): Prisma.Prisma__ClassClient<runtime.Types.Result.GetResult<Prisma.$ClassPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    enrollments<T extends Prisma.Section$enrollmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Section$enrollmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    teacherAssignments<T extends Prisma.Section$teacherAssignmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Section$teacherAssignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeacherSectionAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SectionFieldRefs {
    readonly id: Prisma.FieldRef<"Section", 'String'>;
    readonly schoolId: Prisma.FieldRef<"Section", 'String'>;
    readonly academicYearId: Prisma.FieldRef<"Section", 'String'>;
    readonly classId: Prisma.FieldRef<"Section", 'String'>;
    readonly name: Prisma.FieldRef<"Section", 'String'>;
    readonly capacity: Prisma.FieldRef<"Section", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"Section", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Section", 'DateTime'>;
}
export type SectionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelect<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    include?: Prisma.SectionInclude<ExtArgs> | null;
    where: Prisma.SectionWhereUniqueInput;
};
export type SectionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelect<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    include?: Prisma.SectionInclude<ExtArgs> | null;
    where: Prisma.SectionWhereUniqueInput;
};
export type SectionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelect<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    include?: Prisma.SectionInclude<ExtArgs> | null;
    where?: Prisma.SectionWhereInput;
    orderBy?: Prisma.SectionOrderByWithRelationInput | Prisma.SectionOrderByWithRelationInput[];
    cursor?: Prisma.SectionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SectionScalarFieldEnum | Prisma.SectionScalarFieldEnum[];
};
export type SectionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelect<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    include?: Prisma.SectionInclude<ExtArgs> | null;
    where?: Prisma.SectionWhereInput;
    orderBy?: Prisma.SectionOrderByWithRelationInput | Prisma.SectionOrderByWithRelationInput[];
    cursor?: Prisma.SectionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SectionScalarFieldEnum | Prisma.SectionScalarFieldEnum[];
};
export type SectionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelect<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    include?: Prisma.SectionInclude<ExtArgs> | null;
    where?: Prisma.SectionWhereInput;
    orderBy?: Prisma.SectionOrderByWithRelationInput | Prisma.SectionOrderByWithRelationInput[];
    cursor?: Prisma.SectionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SectionScalarFieldEnum | Prisma.SectionScalarFieldEnum[];
};
export type SectionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelect<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    include?: Prisma.SectionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SectionCreateInput, Prisma.SectionUncheckedCreateInput>;
};
export type SectionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SectionCreateManyInput | Prisma.SectionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SectionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    data: Prisma.SectionCreateManyInput | Prisma.SectionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SectionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SectionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelect<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    include?: Prisma.SectionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SectionUpdateInput, Prisma.SectionUncheckedUpdateInput>;
    where: Prisma.SectionWhereUniqueInput;
};
export type SectionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SectionUpdateManyMutationInput, Prisma.SectionUncheckedUpdateManyInput>;
    where?: Prisma.SectionWhereInput;
    limit?: number;
};
export type SectionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SectionUpdateManyMutationInput, Prisma.SectionUncheckedUpdateManyInput>;
    where?: Prisma.SectionWhereInput;
    limit?: number;
    include?: Prisma.SectionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SectionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelect<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    include?: Prisma.SectionInclude<ExtArgs> | null;
    where: Prisma.SectionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SectionCreateInput, Prisma.SectionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SectionUpdateInput, Prisma.SectionUncheckedUpdateInput>;
};
export type SectionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelect<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    include?: Prisma.SectionInclude<ExtArgs> | null;
    where: Prisma.SectionWhereUniqueInput;
};
export type SectionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SectionWhereInput;
    limit?: number;
};
export type Section$enrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentSelect<ExtArgs> | null;
    omit?: Prisma.StudentEnrollmentOmit<ExtArgs> | null;
    include?: Prisma.StudentEnrollmentInclude<ExtArgs> | null;
    where?: Prisma.StudentEnrollmentWhereInput;
    orderBy?: Prisma.StudentEnrollmentOrderByWithRelationInput | Prisma.StudentEnrollmentOrderByWithRelationInput[];
    cursor?: Prisma.StudentEnrollmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StudentEnrollmentScalarFieldEnum | Prisma.StudentEnrollmentScalarFieldEnum[];
};
export type Section$teacherAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SectionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SectionSelect<ExtArgs> | null;
    omit?: Prisma.SectionOmit<ExtArgs> | null;
    include?: Prisma.SectionInclude<ExtArgs> | null;
};
