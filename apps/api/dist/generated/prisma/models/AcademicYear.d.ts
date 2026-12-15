import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AcademicYearModel = runtime.Types.Result.DefaultSelection<Prisma.$AcademicYearPayload>;
export type AggregateAcademicYear = {
    _count: AcademicYearCountAggregateOutputType | null;
    _min: AcademicYearMinAggregateOutputType | null;
    _max: AcademicYearMaxAggregateOutputType | null;
};
export type AcademicYearMinAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    name: string | null;
    startDate: Date | null;
    endDate: Date | null;
    isCurrent: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AcademicYearMaxAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    name: string | null;
    startDate: Date | null;
    endDate: Date | null;
    isCurrent: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AcademicYearCountAggregateOutputType = {
    id: number;
    schoolId: number;
    name: number;
    startDate: number;
    endDate: number;
    isCurrent: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AcademicYearMinAggregateInputType = {
    id?: true;
    schoolId?: true;
    name?: true;
    startDate?: true;
    endDate?: true;
    isCurrent?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AcademicYearMaxAggregateInputType = {
    id?: true;
    schoolId?: true;
    name?: true;
    startDate?: true;
    endDate?: true;
    isCurrent?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AcademicYearCountAggregateInputType = {
    id?: true;
    schoolId?: true;
    name?: true;
    startDate?: true;
    endDate?: true;
    isCurrent?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AcademicYearAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AcademicYearWhereInput;
    orderBy?: Prisma.AcademicYearOrderByWithRelationInput | Prisma.AcademicYearOrderByWithRelationInput[];
    cursor?: Prisma.AcademicYearWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AcademicYearCountAggregateInputType;
    _min?: AcademicYearMinAggregateInputType;
    _max?: AcademicYearMaxAggregateInputType;
};
export type GetAcademicYearAggregateType<T extends AcademicYearAggregateArgs> = {
    [P in keyof T & keyof AggregateAcademicYear]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAcademicYear[P]> : Prisma.GetScalarType<T[P], AggregateAcademicYear[P]>;
};
export type AcademicYearGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AcademicYearWhereInput;
    orderBy?: Prisma.AcademicYearOrderByWithAggregationInput | Prisma.AcademicYearOrderByWithAggregationInput[];
    by: Prisma.AcademicYearScalarFieldEnum[] | Prisma.AcademicYearScalarFieldEnum;
    having?: Prisma.AcademicYearScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AcademicYearCountAggregateInputType | true;
    _min?: AcademicYearMinAggregateInputType;
    _max?: AcademicYearMaxAggregateInputType;
};
export type AcademicYearGroupByOutputType = {
    id: string;
    schoolId: string;
    name: string;
    startDate: Date;
    endDate: Date;
    isCurrent: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: AcademicYearCountAggregateOutputType | null;
    _min: AcademicYearMinAggregateOutputType | null;
    _max: AcademicYearMaxAggregateOutputType | null;
};
export type GetAcademicYearGroupByPayload<T extends AcademicYearGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AcademicYearGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AcademicYearGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AcademicYearGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AcademicYearGroupByOutputType[P]>;
}>>;
export type AcademicYearWhereInput = {
    AND?: Prisma.AcademicYearWhereInput | Prisma.AcademicYearWhereInput[];
    OR?: Prisma.AcademicYearWhereInput[];
    NOT?: Prisma.AcademicYearWhereInput | Prisma.AcademicYearWhereInput[];
    id?: Prisma.UuidFilter<"AcademicYear"> | string;
    schoolId?: Prisma.UuidFilter<"AcademicYear"> | string;
    name?: Prisma.StringFilter<"AcademicYear"> | string;
    startDate?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
    endDate?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
    isCurrent?: Prisma.BoolFilter<"AcademicYear"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    sections?: Prisma.SectionListRelationFilter;
    enrollments?: Prisma.StudentEnrollmentListRelationFilter;
};
export type AcademicYearOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    isCurrent?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    school?: Prisma.SchoolOrderByWithRelationInput;
    sections?: Prisma.SectionOrderByRelationAggregateInput;
    enrollments?: Prisma.StudentEnrollmentOrderByRelationAggregateInput;
};
export type AcademicYearWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    schoolId_id?: Prisma.AcademicYearSchoolIdIdCompoundUniqueInput;
    schoolId_name?: Prisma.AcademicYearSchoolIdNameCompoundUniqueInput;
    AND?: Prisma.AcademicYearWhereInput | Prisma.AcademicYearWhereInput[];
    OR?: Prisma.AcademicYearWhereInput[];
    NOT?: Prisma.AcademicYearWhereInput | Prisma.AcademicYearWhereInput[];
    schoolId?: Prisma.UuidFilter<"AcademicYear"> | string;
    name?: Prisma.StringFilter<"AcademicYear"> | string;
    startDate?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
    endDate?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
    isCurrent?: Prisma.BoolFilter<"AcademicYear"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    sections?: Prisma.SectionListRelationFilter;
    enrollments?: Prisma.StudentEnrollmentListRelationFilter;
}, "id" | "schoolId_id" | "schoolId_name">;
export type AcademicYearOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    isCurrent?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AcademicYearCountOrderByAggregateInput;
    _max?: Prisma.AcademicYearMaxOrderByAggregateInput;
    _min?: Prisma.AcademicYearMinOrderByAggregateInput;
};
export type AcademicYearScalarWhereWithAggregatesInput = {
    AND?: Prisma.AcademicYearScalarWhereWithAggregatesInput | Prisma.AcademicYearScalarWhereWithAggregatesInput[];
    OR?: Prisma.AcademicYearScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AcademicYearScalarWhereWithAggregatesInput | Prisma.AcademicYearScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AcademicYear"> | string;
    schoolId?: Prisma.UuidWithAggregatesFilter<"AcademicYear"> | string;
    name?: Prisma.StringWithAggregatesFilter<"AcademicYear"> | string;
    startDate?: Prisma.DateTimeWithAggregatesFilter<"AcademicYear"> | Date | string;
    endDate?: Prisma.DateTimeWithAggregatesFilter<"AcademicYear"> | Date | string;
    isCurrent?: Prisma.BoolWithAggregatesFilter<"AcademicYear"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AcademicYear"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"AcademicYear"> | Date | string;
};
export type AcademicYearCreateInput = {
    id?: string;
    name: string;
    startDate: Date | string;
    endDate: Date | string;
    isCurrent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutAcademicYearsInput;
    sections?: Prisma.SectionCreateNestedManyWithoutAcademicYearInput;
    enrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutAcademicYearInput;
};
export type AcademicYearUncheckedCreateInput = {
    id?: string;
    schoolId: string;
    name: string;
    startDate: Date | string;
    endDate: Date | string;
    isCurrent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sections?: Prisma.SectionUncheckedCreateNestedManyWithoutAcademicYearInput;
    enrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutAcademicYearInput;
};
export type AcademicYearUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isCurrent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutAcademicYearsNestedInput;
    sections?: Prisma.SectionUpdateManyWithoutAcademicYearNestedInput;
    enrollments?: Prisma.StudentEnrollmentUpdateManyWithoutAcademicYearNestedInput;
};
export type AcademicYearUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isCurrent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sections?: Prisma.SectionUncheckedUpdateManyWithoutAcademicYearNestedInput;
    enrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutAcademicYearNestedInput;
};
export type AcademicYearCreateManyInput = {
    id?: string;
    schoolId: string;
    name: string;
    startDate: Date | string;
    endDate: Date | string;
    isCurrent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AcademicYearUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isCurrent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AcademicYearUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isCurrent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AcademicYearListRelationFilter = {
    every?: Prisma.AcademicYearWhereInput;
    some?: Prisma.AcademicYearWhereInput;
    none?: Prisma.AcademicYearWhereInput;
};
export type AcademicYearOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AcademicYearSchoolIdIdCompoundUniqueInput = {
    schoolId: string;
    id: string;
};
export type AcademicYearSchoolIdNameCompoundUniqueInput = {
    schoolId: string;
    name: string;
};
export type AcademicYearCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    isCurrent?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AcademicYearMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    isCurrent?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AcademicYearMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    isCurrent?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AcademicYearScalarRelationFilter = {
    is?: Prisma.AcademicYearWhereInput;
    isNot?: Prisma.AcademicYearWhereInput;
};
export type AcademicYearCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.AcademicYearCreateWithoutSchoolInput, Prisma.AcademicYearUncheckedCreateWithoutSchoolInput> | Prisma.AcademicYearCreateWithoutSchoolInput[] | Prisma.AcademicYearUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.AcademicYearCreateOrConnectWithoutSchoolInput | Prisma.AcademicYearCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.AcademicYearCreateManySchoolInputEnvelope;
    connect?: Prisma.AcademicYearWhereUniqueInput | Prisma.AcademicYearWhereUniqueInput[];
};
export type AcademicYearUncheckedCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.AcademicYearCreateWithoutSchoolInput, Prisma.AcademicYearUncheckedCreateWithoutSchoolInput> | Prisma.AcademicYearCreateWithoutSchoolInput[] | Prisma.AcademicYearUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.AcademicYearCreateOrConnectWithoutSchoolInput | Prisma.AcademicYearCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.AcademicYearCreateManySchoolInputEnvelope;
    connect?: Prisma.AcademicYearWhereUniqueInput | Prisma.AcademicYearWhereUniqueInput[];
};
export type AcademicYearUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.AcademicYearCreateWithoutSchoolInput, Prisma.AcademicYearUncheckedCreateWithoutSchoolInput> | Prisma.AcademicYearCreateWithoutSchoolInput[] | Prisma.AcademicYearUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.AcademicYearCreateOrConnectWithoutSchoolInput | Prisma.AcademicYearCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.AcademicYearUpsertWithWhereUniqueWithoutSchoolInput | Prisma.AcademicYearUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.AcademicYearCreateManySchoolInputEnvelope;
    set?: Prisma.AcademicYearWhereUniqueInput | Prisma.AcademicYearWhereUniqueInput[];
    disconnect?: Prisma.AcademicYearWhereUniqueInput | Prisma.AcademicYearWhereUniqueInput[];
    delete?: Prisma.AcademicYearWhereUniqueInput | Prisma.AcademicYearWhereUniqueInput[];
    connect?: Prisma.AcademicYearWhereUniqueInput | Prisma.AcademicYearWhereUniqueInput[];
    update?: Prisma.AcademicYearUpdateWithWhereUniqueWithoutSchoolInput | Prisma.AcademicYearUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.AcademicYearUpdateManyWithWhereWithoutSchoolInput | Prisma.AcademicYearUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.AcademicYearScalarWhereInput | Prisma.AcademicYearScalarWhereInput[];
};
export type AcademicYearUncheckedUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.AcademicYearCreateWithoutSchoolInput, Prisma.AcademicYearUncheckedCreateWithoutSchoolInput> | Prisma.AcademicYearCreateWithoutSchoolInput[] | Prisma.AcademicYearUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.AcademicYearCreateOrConnectWithoutSchoolInput | Prisma.AcademicYearCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.AcademicYearUpsertWithWhereUniqueWithoutSchoolInput | Prisma.AcademicYearUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.AcademicYearCreateManySchoolInputEnvelope;
    set?: Prisma.AcademicYearWhereUniqueInput | Prisma.AcademicYearWhereUniqueInput[];
    disconnect?: Prisma.AcademicYearWhereUniqueInput | Prisma.AcademicYearWhereUniqueInput[];
    delete?: Prisma.AcademicYearWhereUniqueInput | Prisma.AcademicYearWhereUniqueInput[];
    connect?: Prisma.AcademicYearWhereUniqueInput | Prisma.AcademicYearWhereUniqueInput[];
    update?: Prisma.AcademicYearUpdateWithWhereUniqueWithoutSchoolInput | Prisma.AcademicYearUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.AcademicYearUpdateManyWithWhereWithoutSchoolInput | Prisma.AcademicYearUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.AcademicYearScalarWhereInput | Prisma.AcademicYearScalarWhereInput[];
};
export type AcademicYearCreateNestedOneWithoutSectionsInput = {
    create?: Prisma.XOR<Prisma.AcademicYearCreateWithoutSectionsInput, Prisma.AcademicYearUncheckedCreateWithoutSectionsInput>;
    connectOrCreate?: Prisma.AcademicYearCreateOrConnectWithoutSectionsInput;
    connect?: Prisma.AcademicYearWhereUniqueInput;
};
export type AcademicYearUpdateOneRequiredWithoutSectionsNestedInput = {
    create?: Prisma.XOR<Prisma.AcademicYearCreateWithoutSectionsInput, Prisma.AcademicYearUncheckedCreateWithoutSectionsInput>;
    connectOrCreate?: Prisma.AcademicYearCreateOrConnectWithoutSectionsInput;
    upsert?: Prisma.AcademicYearUpsertWithoutSectionsInput;
    connect?: Prisma.AcademicYearWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AcademicYearUpdateToOneWithWhereWithoutSectionsInput, Prisma.AcademicYearUpdateWithoutSectionsInput>, Prisma.AcademicYearUncheckedUpdateWithoutSectionsInput>;
};
export type AcademicYearCreateNestedOneWithoutEnrollmentsInput = {
    create?: Prisma.XOR<Prisma.AcademicYearCreateWithoutEnrollmentsInput, Prisma.AcademicYearUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.AcademicYearCreateOrConnectWithoutEnrollmentsInput;
    connect?: Prisma.AcademicYearWhereUniqueInput;
};
export type AcademicYearUpdateOneRequiredWithoutEnrollmentsNestedInput = {
    create?: Prisma.XOR<Prisma.AcademicYearCreateWithoutEnrollmentsInput, Prisma.AcademicYearUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.AcademicYearCreateOrConnectWithoutEnrollmentsInput;
    upsert?: Prisma.AcademicYearUpsertWithoutEnrollmentsInput;
    connect?: Prisma.AcademicYearWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AcademicYearUpdateToOneWithWhereWithoutEnrollmentsInput, Prisma.AcademicYearUpdateWithoutEnrollmentsInput>, Prisma.AcademicYearUncheckedUpdateWithoutEnrollmentsInput>;
};
export type AcademicYearCreateWithoutSchoolInput = {
    id?: string;
    name: string;
    startDate: Date | string;
    endDate: Date | string;
    isCurrent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sections?: Prisma.SectionCreateNestedManyWithoutAcademicYearInput;
    enrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutAcademicYearInput;
};
export type AcademicYearUncheckedCreateWithoutSchoolInput = {
    id?: string;
    name: string;
    startDate: Date | string;
    endDate: Date | string;
    isCurrent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sections?: Prisma.SectionUncheckedCreateNestedManyWithoutAcademicYearInput;
    enrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutAcademicYearInput;
};
export type AcademicYearCreateOrConnectWithoutSchoolInput = {
    where: Prisma.AcademicYearWhereUniqueInput;
    create: Prisma.XOR<Prisma.AcademicYearCreateWithoutSchoolInput, Prisma.AcademicYearUncheckedCreateWithoutSchoolInput>;
};
export type AcademicYearCreateManySchoolInputEnvelope = {
    data: Prisma.AcademicYearCreateManySchoolInput | Prisma.AcademicYearCreateManySchoolInput[];
    skipDuplicates?: boolean;
};
export type AcademicYearUpsertWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.AcademicYearWhereUniqueInput;
    update: Prisma.XOR<Prisma.AcademicYearUpdateWithoutSchoolInput, Prisma.AcademicYearUncheckedUpdateWithoutSchoolInput>;
    create: Prisma.XOR<Prisma.AcademicYearCreateWithoutSchoolInput, Prisma.AcademicYearUncheckedCreateWithoutSchoolInput>;
};
export type AcademicYearUpdateWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.AcademicYearWhereUniqueInput;
    data: Prisma.XOR<Prisma.AcademicYearUpdateWithoutSchoolInput, Prisma.AcademicYearUncheckedUpdateWithoutSchoolInput>;
};
export type AcademicYearUpdateManyWithWhereWithoutSchoolInput = {
    where: Prisma.AcademicYearScalarWhereInput;
    data: Prisma.XOR<Prisma.AcademicYearUpdateManyMutationInput, Prisma.AcademicYearUncheckedUpdateManyWithoutSchoolInput>;
};
export type AcademicYearScalarWhereInput = {
    AND?: Prisma.AcademicYearScalarWhereInput | Prisma.AcademicYearScalarWhereInput[];
    OR?: Prisma.AcademicYearScalarWhereInput[];
    NOT?: Prisma.AcademicYearScalarWhereInput | Prisma.AcademicYearScalarWhereInput[];
    id?: Prisma.UuidFilter<"AcademicYear"> | string;
    schoolId?: Prisma.UuidFilter<"AcademicYear"> | string;
    name?: Prisma.StringFilter<"AcademicYear"> | string;
    startDate?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
    endDate?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
    isCurrent?: Prisma.BoolFilter<"AcademicYear"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AcademicYear"> | Date | string;
};
export type AcademicYearCreateWithoutSectionsInput = {
    id?: string;
    name: string;
    startDate: Date | string;
    endDate: Date | string;
    isCurrent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutAcademicYearsInput;
    enrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutAcademicYearInput;
};
export type AcademicYearUncheckedCreateWithoutSectionsInput = {
    id?: string;
    schoolId: string;
    name: string;
    startDate: Date | string;
    endDate: Date | string;
    isCurrent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutAcademicYearInput;
};
export type AcademicYearCreateOrConnectWithoutSectionsInput = {
    where: Prisma.AcademicYearWhereUniqueInput;
    create: Prisma.XOR<Prisma.AcademicYearCreateWithoutSectionsInput, Prisma.AcademicYearUncheckedCreateWithoutSectionsInput>;
};
export type AcademicYearUpsertWithoutSectionsInput = {
    update: Prisma.XOR<Prisma.AcademicYearUpdateWithoutSectionsInput, Prisma.AcademicYearUncheckedUpdateWithoutSectionsInput>;
    create: Prisma.XOR<Prisma.AcademicYearCreateWithoutSectionsInput, Prisma.AcademicYearUncheckedCreateWithoutSectionsInput>;
    where?: Prisma.AcademicYearWhereInput;
};
export type AcademicYearUpdateToOneWithWhereWithoutSectionsInput = {
    where?: Prisma.AcademicYearWhereInput;
    data: Prisma.XOR<Prisma.AcademicYearUpdateWithoutSectionsInput, Prisma.AcademicYearUncheckedUpdateWithoutSectionsInput>;
};
export type AcademicYearUpdateWithoutSectionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isCurrent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutAcademicYearsNestedInput;
    enrollments?: Prisma.StudentEnrollmentUpdateManyWithoutAcademicYearNestedInput;
};
export type AcademicYearUncheckedUpdateWithoutSectionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isCurrent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutAcademicYearNestedInput;
};
export type AcademicYearCreateWithoutEnrollmentsInput = {
    id?: string;
    name: string;
    startDate: Date | string;
    endDate: Date | string;
    isCurrent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutAcademicYearsInput;
    sections?: Prisma.SectionCreateNestedManyWithoutAcademicYearInput;
};
export type AcademicYearUncheckedCreateWithoutEnrollmentsInput = {
    id?: string;
    schoolId: string;
    name: string;
    startDate: Date | string;
    endDate: Date | string;
    isCurrent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sections?: Prisma.SectionUncheckedCreateNestedManyWithoutAcademicYearInput;
};
export type AcademicYearCreateOrConnectWithoutEnrollmentsInput = {
    where: Prisma.AcademicYearWhereUniqueInput;
    create: Prisma.XOR<Prisma.AcademicYearCreateWithoutEnrollmentsInput, Prisma.AcademicYearUncheckedCreateWithoutEnrollmentsInput>;
};
export type AcademicYearUpsertWithoutEnrollmentsInput = {
    update: Prisma.XOR<Prisma.AcademicYearUpdateWithoutEnrollmentsInput, Prisma.AcademicYearUncheckedUpdateWithoutEnrollmentsInput>;
    create: Prisma.XOR<Prisma.AcademicYearCreateWithoutEnrollmentsInput, Prisma.AcademicYearUncheckedCreateWithoutEnrollmentsInput>;
    where?: Prisma.AcademicYearWhereInput;
};
export type AcademicYearUpdateToOneWithWhereWithoutEnrollmentsInput = {
    where?: Prisma.AcademicYearWhereInput;
    data: Prisma.XOR<Prisma.AcademicYearUpdateWithoutEnrollmentsInput, Prisma.AcademicYearUncheckedUpdateWithoutEnrollmentsInput>;
};
export type AcademicYearUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isCurrent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutAcademicYearsNestedInput;
    sections?: Prisma.SectionUpdateManyWithoutAcademicYearNestedInput;
};
export type AcademicYearUncheckedUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isCurrent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sections?: Prisma.SectionUncheckedUpdateManyWithoutAcademicYearNestedInput;
};
export type AcademicYearCreateManySchoolInput = {
    id?: string;
    name: string;
    startDate: Date | string;
    endDate: Date | string;
    isCurrent?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AcademicYearUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isCurrent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sections?: Prisma.SectionUpdateManyWithoutAcademicYearNestedInput;
    enrollments?: Prisma.StudentEnrollmentUpdateManyWithoutAcademicYearNestedInput;
};
export type AcademicYearUncheckedUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isCurrent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sections?: Prisma.SectionUncheckedUpdateManyWithoutAcademicYearNestedInput;
    enrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutAcademicYearNestedInput;
};
export type AcademicYearUncheckedUpdateManyWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    isCurrent?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AcademicYearCountOutputType = {
    sections: number;
    enrollments: number;
};
export type AcademicYearCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    sections?: boolean | AcademicYearCountOutputTypeCountSectionsArgs;
    enrollments?: boolean | AcademicYearCountOutputTypeCountEnrollmentsArgs;
};
export type AcademicYearCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearCountOutputTypeSelect<ExtArgs> | null;
};
export type AcademicYearCountOutputTypeCountSectionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SectionWhereInput;
};
export type AcademicYearCountOutputTypeCountEnrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentEnrollmentWhereInput;
};
export type AcademicYearSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    name?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    isCurrent?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    sections?: boolean | Prisma.AcademicYear$sectionsArgs<ExtArgs>;
    enrollments?: boolean | Prisma.AcademicYear$enrollmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.AcademicYearCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["academicYear"]>;
export type AcademicYearSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    name?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    isCurrent?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["academicYear"]>;
export type AcademicYearSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    name?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    isCurrent?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["academicYear"]>;
export type AcademicYearSelectScalar = {
    id?: boolean;
    schoolId?: boolean;
    name?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    isCurrent?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AcademicYearOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "schoolId" | "name" | "startDate" | "endDate" | "isCurrent" | "createdAt" | "updatedAt", ExtArgs["result"]["academicYear"]>;
export type AcademicYearInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    sections?: boolean | Prisma.AcademicYear$sectionsArgs<ExtArgs>;
    enrollments?: boolean | Prisma.AcademicYear$enrollmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.AcademicYearCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AcademicYearIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
};
export type AcademicYearIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
};
export type $AcademicYearPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AcademicYear";
    objects: {
        school: Prisma.$SchoolPayload<ExtArgs>;
        sections: Prisma.$SectionPayload<ExtArgs>[];
        enrollments: Prisma.$StudentEnrollmentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        schoolId: string;
        name: string;
        startDate: Date;
        endDate: Date;
        isCurrent: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["academicYear"]>;
    composites: {};
};
export type AcademicYearGetPayload<S extends boolean | null | undefined | AcademicYearDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload, S>;
export type AcademicYearCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AcademicYearFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AcademicYearCountAggregateInputType | true;
};
export interface AcademicYearDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AcademicYear'];
        meta: {
            name: 'AcademicYear';
        };
    };
    findUnique<T extends AcademicYearFindUniqueArgs>(args: Prisma.SelectSubset<T, AcademicYearFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AcademicYearClient<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AcademicYearFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AcademicYearFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AcademicYearClient<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AcademicYearFindFirstArgs>(args?: Prisma.SelectSubset<T, AcademicYearFindFirstArgs<ExtArgs>>): Prisma.Prisma__AcademicYearClient<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AcademicYearFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AcademicYearFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AcademicYearClient<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AcademicYearFindManyArgs>(args?: Prisma.SelectSubset<T, AcademicYearFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AcademicYearCreateArgs>(args: Prisma.SelectSubset<T, AcademicYearCreateArgs<ExtArgs>>): Prisma.Prisma__AcademicYearClient<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AcademicYearCreateManyArgs>(args?: Prisma.SelectSubset<T, AcademicYearCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AcademicYearCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AcademicYearCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AcademicYearDeleteArgs>(args: Prisma.SelectSubset<T, AcademicYearDeleteArgs<ExtArgs>>): Prisma.Prisma__AcademicYearClient<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AcademicYearUpdateArgs>(args: Prisma.SelectSubset<T, AcademicYearUpdateArgs<ExtArgs>>): Prisma.Prisma__AcademicYearClient<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AcademicYearDeleteManyArgs>(args?: Prisma.SelectSubset<T, AcademicYearDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AcademicYearUpdateManyArgs>(args: Prisma.SelectSubset<T, AcademicYearUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AcademicYearUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AcademicYearUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AcademicYearUpsertArgs>(args: Prisma.SelectSubset<T, AcademicYearUpsertArgs<ExtArgs>>): Prisma.Prisma__AcademicYearClient<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AcademicYearCountArgs>(args?: Prisma.Subset<T, AcademicYearCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AcademicYearCountAggregateOutputType> : number>;
    aggregate<T extends AcademicYearAggregateArgs>(args: Prisma.Subset<T, AcademicYearAggregateArgs>): Prisma.PrismaPromise<GetAcademicYearAggregateType<T>>;
    groupBy<T extends AcademicYearGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AcademicYearGroupByArgs['orderBy'];
    } : {
        orderBy?: AcademicYearGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AcademicYearGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAcademicYearGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AcademicYearFieldRefs;
}
export interface Prisma__AcademicYearClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    school<T extends Prisma.SchoolDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolDefaultArgs<ExtArgs>>): Prisma.Prisma__SchoolClient<runtime.Types.Result.GetResult<Prisma.$SchoolPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    sections<T extends Prisma.AcademicYear$sectionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AcademicYear$sectionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    enrollments<T extends Prisma.AcademicYear$enrollmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AcademicYear$enrollmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AcademicYearFieldRefs {
    readonly id: Prisma.FieldRef<"AcademicYear", 'String'>;
    readonly schoolId: Prisma.FieldRef<"AcademicYear", 'String'>;
    readonly name: Prisma.FieldRef<"AcademicYear", 'String'>;
    readonly startDate: Prisma.FieldRef<"AcademicYear", 'DateTime'>;
    readonly endDate: Prisma.FieldRef<"AcademicYear", 'DateTime'>;
    readonly isCurrent: Prisma.FieldRef<"AcademicYear", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"AcademicYear", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"AcademicYear", 'DateTime'>;
}
export type AcademicYearFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelect<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    include?: Prisma.AcademicYearInclude<ExtArgs> | null;
    where: Prisma.AcademicYearWhereUniqueInput;
};
export type AcademicYearFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelect<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    include?: Prisma.AcademicYearInclude<ExtArgs> | null;
    where: Prisma.AcademicYearWhereUniqueInput;
};
export type AcademicYearFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelect<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    include?: Prisma.AcademicYearInclude<ExtArgs> | null;
    where?: Prisma.AcademicYearWhereInput;
    orderBy?: Prisma.AcademicYearOrderByWithRelationInput | Prisma.AcademicYearOrderByWithRelationInput[];
    cursor?: Prisma.AcademicYearWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AcademicYearScalarFieldEnum | Prisma.AcademicYearScalarFieldEnum[];
};
export type AcademicYearFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelect<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    include?: Prisma.AcademicYearInclude<ExtArgs> | null;
    where?: Prisma.AcademicYearWhereInput;
    orderBy?: Prisma.AcademicYearOrderByWithRelationInput | Prisma.AcademicYearOrderByWithRelationInput[];
    cursor?: Prisma.AcademicYearWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AcademicYearScalarFieldEnum | Prisma.AcademicYearScalarFieldEnum[];
};
export type AcademicYearFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelect<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    include?: Prisma.AcademicYearInclude<ExtArgs> | null;
    where?: Prisma.AcademicYearWhereInput;
    orderBy?: Prisma.AcademicYearOrderByWithRelationInput | Prisma.AcademicYearOrderByWithRelationInput[];
    cursor?: Prisma.AcademicYearWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AcademicYearScalarFieldEnum | Prisma.AcademicYearScalarFieldEnum[];
};
export type AcademicYearCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelect<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    include?: Prisma.AcademicYearInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AcademicYearCreateInput, Prisma.AcademicYearUncheckedCreateInput>;
};
export type AcademicYearCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AcademicYearCreateManyInput | Prisma.AcademicYearCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AcademicYearCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    data: Prisma.AcademicYearCreateManyInput | Prisma.AcademicYearCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AcademicYearIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AcademicYearUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelect<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    include?: Prisma.AcademicYearInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AcademicYearUpdateInput, Prisma.AcademicYearUncheckedUpdateInput>;
    where: Prisma.AcademicYearWhereUniqueInput;
};
export type AcademicYearUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AcademicYearUpdateManyMutationInput, Prisma.AcademicYearUncheckedUpdateManyInput>;
    where?: Prisma.AcademicYearWhereInput;
    limit?: number;
};
export type AcademicYearUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AcademicYearUpdateManyMutationInput, Prisma.AcademicYearUncheckedUpdateManyInput>;
    where?: Prisma.AcademicYearWhereInput;
    limit?: number;
    include?: Prisma.AcademicYearIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AcademicYearUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelect<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    include?: Prisma.AcademicYearInclude<ExtArgs> | null;
    where: Prisma.AcademicYearWhereUniqueInput;
    create: Prisma.XOR<Prisma.AcademicYearCreateInput, Prisma.AcademicYearUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AcademicYearUpdateInput, Prisma.AcademicYearUncheckedUpdateInput>;
};
export type AcademicYearDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelect<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    include?: Prisma.AcademicYearInclude<ExtArgs> | null;
    where: Prisma.AcademicYearWhereUniqueInput;
};
export type AcademicYearDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AcademicYearWhereInput;
    limit?: number;
};
export type AcademicYear$sectionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AcademicYear$enrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AcademicYearDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AcademicYearSelect<ExtArgs> | null;
    omit?: Prisma.AcademicYearOmit<ExtArgs> | null;
    include?: Prisma.AcademicYearInclude<ExtArgs> | null;
};
