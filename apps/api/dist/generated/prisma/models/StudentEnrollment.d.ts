import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type StudentEnrollmentModel = runtime.Types.Result.DefaultSelection<Prisma.$StudentEnrollmentPayload>;
export type AggregateStudentEnrollment = {
    _count: StudentEnrollmentCountAggregateOutputType | null;
    _min: StudentEnrollmentMinAggregateOutputType | null;
    _max: StudentEnrollmentMaxAggregateOutputType | null;
};
export type StudentEnrollmentMinAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    studentId: string | null;
    academicYearId: string | null;
    sectionId: string | null;
    rollNumberEncrypted: string | null;
    status: $Enums.EnrollmentStatus | null;
    previousEnrollmentId: string | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type StudentEnrollmentMaxAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    studentId: string | null;
    academicYearId: string | null;
    sectionId: string | null;
    rollNumberEncrypted: string | null;
    status: $Enums.EnrollmentStatus | null;
    previousEnrollmentId: string | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type StudentEnrollmentCountAggregateOutputType = {
    id: number;
    schoolId: number;
    studentId: number;
    academicYearId: number;
    sectionId: number;
    rollNumberEncrypted: number;
    status: number;
    previousEnrollmentId: number;
    effectiveFrom: number;
    effectiveTo: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type StudentEnrollmentMinAggregateInputType = {
    id?: true;
    schoolId?: true;
    studentId?: true;
    academicYearId?: true;
    sectionId?: true;
    rollNumberEncrypted?: true;
    status?: true;
    previousEnrollmentId?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type StudentEnrollmentMaxAggregateInputType = {
    id?: true;
    schoolId?: true;
    studentId?: true;
    academicYearId?: true;
    sectionId?: true;
    rollNumberEncrypted?: true;
    status?: true;
    previousEnrollmentId?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type StudentEnrollmentCountAggregateInputType = {
    id?: true;
    schoolId?: true;
    studentId?: true;
    academicYearId?: true;
    sectionId?: true;
    rollNumberEncrypted?: true;
    status?: true;
    previousEnrollmentId?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type StudentEnrollmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentEnrollmentWhereInput;
    orderBy?: Prisma.StudentEnrollmentOrderByWithRelationInput | Prisma.StudentEnrollmentOrderByWithRelationInput[];
    cursor?: Prisma.StudentEnrollmentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | StudentEnrollmentCountAggregateInputType;
    _min?: StudentEnrollmentMinAggregateInputType;
    _max?: StudentEnrollmentMaxAggregateInputType;
};
export type GetStudentEnrollmentAggregateType<T extends StudentEnrollmentAggregateArgs> = {
    [P in keyof T & keyof AggregateStudentEnrollment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStudentEnrollment[P]> : Prisma.GetScalarType<T[P], AggregateStudentEnrollment[P]>;
};
export type StudentEnrollmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentEnrollmentWhereInput;
    orderBy?: Prisma.StudentEnrollmentOrderByWithAggregationInput | Prisma.StudentEnrollmentOrderByWithAggregationInput[];
    by: Prisma.StudentEnrollmentScalarFieldEnum[] | Prisma.StudentEnrollmentScalarFieldEnum;
    having?: Prisma.StudentEnrollmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StudentEnrollmentCountAggregateInputType | true;
    _min?: StudentEnrollmentMinAggregateInputType;
    _max?: StudentEnrollmentMaxAggregateInputType;
};
export type StudentEnrollmentGroupByOutputType = {
    id: string;
    schoolId: string;
    studentId: string;
    academicYearId: string;
    sectionId: string;
    rollNumberEncrypted: string | null;
    status: $Enums.EnrollmentStatus;
    previousEnrollmentId: string | null;
    effectiveFrom: Date;
    effectiveTo: Date | null;
    createdAt: Date;
    updatedAt: Date;
    _count: StudentEnrollmentCountAggregateOutputType | null;
    _min: StudentEnrollmentMinAggregateOutputType | null;
    _max: StudentEnrollmentMaxAggregateOutputType | null;
};
export type GetStudentEnrollmentGroupByPayload<T extends StudentEnrollmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StudentEnrollmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StudentEnrollmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StudentEnrollmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StudentEnrollmentGroupByOutputType[P]>;
}>>;
export type StudentEnrollmentWhereInput = {
    AND?: Prisma.StudentEnrollmentWhereInput | Prisma.StudentEnrollmentWhereInput[];
    OR?: Prisma.StudentEnrollmentWhereInput[];
    NOT?: Prisma.StudentEnrollmentWhereInput | Prisma.StudentEnrollmentWhereInput[];
    id?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    schoolId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    studentId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    academicYearId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    sectionId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    rollNumberEncrypted?: Prisma.StringNullableFilter<"StudentEnrollment"> | string | null;
    status?: Prisma.EnumEnrollmentStatusFilter<"StudentEnrollment"> | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.UuidNullableFilter<"StudentEnrollment"> | string | null;
    effectiveFrom?: Prisma.DateTimeFilter<"StudentEnrollment"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"StudentEnrollment"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"StudentEnrollment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StudentEnrollment"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    student?: Prisma.XOR<Prisma.StudentScalarRelationFilter, Prisma.StudentWhereInput>;
    academicYear?: Prisma.XOR<Prisma.AcademicYearScalarRelationFilter, Prisma.AcademicYearWhereInput>;
    section?: Prisma.XOR<Prisma.SectionScalarRelationFilter, Prisma.SectionWhereInput>;
    previousEnrollment?: Prisma.XOR<Prisma.StudentEnrollmentNullableScalarRelationFilter, Prisma.StudentEnrollmentWhereInput> | null;
    nextEnrollments?: Prisma.StudentEnrollmentListRelationFilter;
};
export type StudentEnrollmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    academicYearId?: Prisma.SortOrder;
    sectionId?: Prisma.SortOrder;
    rollNumberEncrypted?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    previousEnrollmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    school?: Prisma.SchoolOrderByWithRelationInput;
    student?: Prisma.StudentOrderByWithRelationInput;
    academicYear?: Prisma.AcademicYearOrderByWithRelationInput;
    section?: Prisma.SectionOrderByWithRelationInput;
    previousEnrollment?: Prisma.StudentEnrollmentOrderByWithRelationInput;
    nextEnrollments?: Prisma.StudentEnrollmentOrderByRelationAggregateInput;
};
export type StudentEnrollmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    schoolId_id?: Prisma.StudentEnrollmentSchoolIdIdCompoundUniqueInput;
    schoolId_studentId_id?: Prisma.StudentEnrollmentSchoolIdStudentIdIdCompoundUniqueInput;
    AND?: Prisma.StudentEnrollmentWhereInput | Prisma.StudentEnrollmentWhereInput[];
    OR?: Prisma.StudentEnrollmentWhereInput[];
    NOT?: Prisma.StudentEnrollmentWhereInput | Prisma.StudentEnrollmentWhereInput[];
    schoolId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    studentId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    academicYearId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    sectionId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    rollNumberEncrypted?: Prisma.StringNullableFilter<"StudentEnrollment"> | string | null;
    status?: Prisma.EnumEnrollmentStatusFilter<"StudentEnrollment"> | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.UuidNullableFilter<"StudentEnrollment"> | string | null;
    effectiveFrom?: Prisma.DateTimeFilter<"StudentEnrollment"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"StudentEnrollment"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"StudentEnrollment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StudentEnrollment"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    student?: Prisma.XOR<Prisma.StudentScalarRelationFilter, Prisma.StudentWhereInput>;
    academicYear?: Prisma.XOR<Prisma.AcademicYearScalarRelationFilter, Prisma.AcademicYearWhereInput>;
    section?: Prisma.XOR<Prisma.SectionScalarRelationFilter, Prisma.SectionWhereInput>;
    previousEnrollment?: Prisma.XOR<Prisma.StudentEnrollmentNullableScalarRelationFilter, Prisma.StudentEnrollmentWhereInput> | null;
    nextEnrollments?: Prisma.StudentEnrollmentListRelationFilter;
}, "id" | "schoolId_id" | "schoolId_studentId_id">;
export type StudentEnrollmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    academicYearId?: Prisma.SortOrder;
    sectionId?: Prisma.SortOrder;
    rollNumberEncrypted?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    previousEnrollmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.StudentEnrollmentCountOrderByAggregateInput;
    _max?: Prisma.StudentEnrollmentMaxOrderByAggregateInput;
    _min?: Prisma.StudentEnrollmentMinOrderByAggregateInput;
};
export type StudentEnrollmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.StudentEnrollmentScalarWhereWithAggregatesInput | Prisma.StudentEnrollmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.StudentEnrollmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StudentEnrollmentScalarWhereWithAggregatesInput | Prisma.StudentEnrollmentScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"StudentEnrollment"> | string;
    schoolId?: Prisma.UuidWithAggregatesFilter<"StudentEnrollment"> | string;
    studentId?: Prisma.UuidWithAggregatesFilter<"StudentEnrollment"> | string;
    academicYearId?: Prisma.UuidWithAggregatesFilter<"StudentEnrollment"> | string;
    sectionId?: Prisma.UuidWithAggregatesFilter<"StudentEnrollment"> | string;
    rollNumberEncrypted?: Prisma.StringNullableWithAggregatesFilter<"StudentEnrollment"> | string | null;
    status?: Prisma.EnumEnrollmentStatusWithAggregatesFilter<"StudentEnrollment"> | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.UuidNullableWithAggregatesFilter<"StudentEnrollment"> | string | null;
    effectiveFrom?: Prisma.DateTimeWithAggregatesFilter<"StudentEnrollment"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableWithAggregatesFilter<"StudentEnrollment"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"StudentEnrollment"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"StudentEnrollment"> | Date | string;
};
export type StudentEnrollmentCreateInput = {
    id?: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutStudentEnrollmentsInput;
    student: Prisma.StudentCreateNestedOneWithoutEnrollmentsInput;
    academicYear: Prisma.AcademicYearCreateNestedOneWithoutEnrollmentsInput;
    section: Prisma.SectionCreateNestedOneWithoutEnrollmentsInput;
    previousEnrollment?: Prisma.StudentEnrollmentCreateNestedOneWithoutNextEnrollmentsInput;
    nextEnrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentUncheckedCreateInput = {
    id?: string;
    schoolId: string;
    studentId: string;
    academicYearId: string;
    sectionId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    previousEnrollmentId?: string | null;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutStudentEnrollmentsNestedInput;
    student?: Prisma.StudentUpdateOneRequiredWithoutEnrollmentsNestedInput;
    academicYear?: Prisma.AcademicYearUpdateOneRequiredWithoutEnrollmentsNestedInput;
    section?: Prisma.SectionUpdateOneRequiredWithoutEnrollmentsNestedInput;
    previousEnrollment?: Prisma.StudentEnrollmentUpdateOneWithoutNextEnrollmentsNestedInput;
    nextEnrollments?: Prisma.StudentEnrollmentUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentCreateManyInput = {
    id?: string;
    schoolId: string;
    studentId: string;
    academicYearId: string;
    sectionId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    previousEnrollmentId?: string | null;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StudentEnrollmentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StudentEnrollmentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StudentEnrollmentListRelationFilter = {
    every?: Prisma.StudentEnrollmentWhereInput;
    some?: Prisma.StudentEnrollmentWhereInput;
    none?: Prisma.StudentEnrollmentWhereInput;
};
export type StudentEnrollmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StudentEnrollmentNullableScalarRelationFilter = {
    is?: Prisma.StudentEnrollmentWhereInput | null;
    isNot?: Prisma.StudentEnrollmentWhereInput | null;
};
export type StudentEnrollmentSchoolIdIdCompoundUniqueInput = {
    schoolId: string;
    id: string;
};
export type StudentEnrollmentSchoolIdStudentIdIdCompoundUniqueInput = {
    schoolId: string;
    studentId: string;
    id: string;
};
export type StudentEnrollmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    academicYearId?: Prisma.SortOrder;
    sectionId?: Prisma.SortOrder;
    rollNumberEncrypted?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    previousEnrollmentId?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type StudentEnrollmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    academicYearId?: Prisma.SortOrder;
    sectionId?: Prisma.SortOrder;
    rollNumberEncrypted?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    previousEnrollmentId?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type StudentEnrollmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    academicYearId?: Prisma.SortOrder;
    sectionId?: Prisma.SortOrder;
    rollNumberEncrypted?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    previousEnrollmentId?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type StudentEnrollmentCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSchoolInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSchoolInput> | Prisma.StudentEnrollmentCreateWithoutSchoolInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutSchoolInput | Prisma.StudentEnrollmentCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.StudentEnrollmentCreateManySchoolInputEnvelope;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
};
export type StudentEnrollmentUncheckedCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSchoolInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSchoolInput> | Prisma.StudentEnrollmentCreateWithoutSchoolInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutSchoolInput | Prisma.StudentEnrollmentCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.StudentEnrollmentCreateManySchoolInputEnvelope;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
};
export type StudentEnrollmentUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSchoolInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSchoolInput> | Prisma.StudentEnrollmentCreateWithoutSchoolInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutSchoolInput | Prisma.StudentEnrollmentCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutSchoolInput | Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.StudentEnrollmentCreateManySchoolInputEnvelope;
    set?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    disconnect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    delete?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    update?: Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutSchoolInput | Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.StudentEnrollmentUpdateManyWithWhereWithoutSchoolInput | Prisma.StudentEnrollmentUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
};
export type StudentEnrollmentUncheckedUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSchoolInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSchoolInput> | Prisma.StudentEnrollmentCreateWithoutSchoolInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutSchoolInput | Prisma.StudentEnrollmentCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutSchoolInput | Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.StudentEnrollmentCreateManySchoolInputEnvelope;
    set?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    disconnect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    delete?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    update?: Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutSchoolInput | Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.StudentEnrollmentUpdateManyWithWhereWithoutSchoolInput | Prisma.StudentEnrollmentUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
};
export type StudentEnrollmentCreateNestedManyWithoutAcademicYearInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutAcademicYearInput, Prisma.StudentEnrollmentUncheckedCreateWithoutAcademicYearInput> | Prisma.StudentEnrollmentCreateWithoutAcademicYearInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutAcademicYearInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutAcademicYearInput | Prisma.StudentEnrollmentCreateOrConnectWithoutAcademicYearInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyAcademicYearInputEnvelope;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
};
export type StudentEnrollmentUncheckedCreateNestedManyWithoutAcademicYearInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutAcademicYearInput, Prisma.StudentEnrollmentUncheckedCreateWithoutAcademicYearInput> | Prisma.StudentEnrollmentCreateWithoutAcademicYearInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutAcademicYearInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutAcademicYearInput | Prisma.StudentEnrollmentCreateOrConnectWithoutAcademicYearInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyAcademicYearInputEnvelope;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
};
export type StudentEnrollmentUpdateManyWithoutAcademicYearNestedInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutAcademicYearInput, Prisma.StudentEnrollmentUncheckedCreateWithoutAcademicYearInput> | Prisma.StudentEnrollmentCreateWithoutAcademicYearInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutAcademicYearInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutAcademicYearInput | Prisma.StudentEnrollmentCreateOrConnectWithoutAcademicYearInput[];
    upsert?: Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutAcademicYearInput | Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutAcademicYearInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyAcademicYearInputEnvelope;
    set?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    disconnect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    delete?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    update?: Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutAcademicYearInput | Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutAcademicYearInput[];
    updateMany?: Prisma.StudentEnrollmentUpdateManyWithWhereWithoutAcademicYearInput | Prisma.StudentEnrollmentUpdateManyWithWhereWithoutAcademicYearInput[];
    deleteMany?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
};
export type StudentEnrollmentUncheckedUpdateManyWithoutAcademicYearNestedInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutAcademicYearInput, Prisma.StudentEnrollmentUncheckedCreateWithoutAcademicYearInput> | Prisma.StudentEnrollmentCreateWithoutAcademicYearInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutAcademicYearInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutAcademicYearInput | Prisma.StudentEnrollmentCreateOrConnectWithoutAcademicYearInput[];
    upsert?: Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutAcademicYearInput | Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutAcademicYearInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyAcademicYearInputEnvelope;
    set?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    disconnect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    delete?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    update?: Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutAcademicYearInput | Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutAcademicYearInput[];
    updateMany?: Prisma.StudentEnrollmentUpdateManyWithWhereWithoutAcademicYearInput | Prisma.StudentEnrollmentUpdateManyWithWhereWithoutAcademicYearInput[];
    deleteMany?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
};
export type StudentEnrollmentCreateNestedManyWithoutSectionInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSectionInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSectionInput> | Prisma.StudentEnrollmentCreateWithoutSectionInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutSectionInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutSectionInput | Prisma.StudentEnrollmentCreateOrConnectWithoutSectionInput[];
    createMany?: Prisma.StudentEnrollmentCreateManySectionInputEnvelope;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
};
export type StudentEnrollmentUncheckedCreateNestedManyWithoutSectionInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSectionInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSectionInput> | Prisma.StudentEnrollmentCreateWithoutSectionInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutSectionInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutSectionInput | Prisma.StudentEnrollmentCreateOrConnectWithoutSectionInput[];
    createMany?: Prisma.StudentEnrollmentCreateManySectionInputEnvelope;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
};
export type StudentEnrollmentUpdateManyWithoutSectionNestedInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSectionInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSectionInput> | Prisma.StudentEnrollmentCreateWithoutSectionInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutSectionInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutSectionInput | Prisma.StudentEnrollmentCreateOrConnectWithoutSectionInput[];
    upsert?: Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutSectionInput | Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutSectionInput[];
    createMany?: Prisma.StudentEnrollmentCreateManySectionInputEnvelope;
    set?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    disconnect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    delete?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    update?: Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutSectionInput | Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutSectionInput[];
    updateMany?: Prisma.StudentEnrollmentUpdateManyWithWhereWithoutSectionInput | Prisma.StudentEnrollmentUpdateManyWithWhereWithoutSectionInput[];
    deleteMany?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
};
export type StudentEnrollmentUncheckedUpdateManyWithoutSectionNestedInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSectionInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSectionInput> | Prisma.StudentEnrollmentCreateWithoutSectionInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutSectionInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutSectionInput | Prisma.StudentEnrollmentCreateOrConnectWithoutSectionInput[];
    upsert?: Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutSectionInput | Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutSectionInput[];
    createMany?: Prisma.StudentEnrollmentCreateManySectionInputEnvelope;
    set?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    disconnect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    delete?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    update?: Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutSectionInput | Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutSectionInput[];
    updateMany?: Prisma.StudentEnrollmentUpdateManyWithWhereWithoutSectionInput | Prisma.StudentEnrollmentUpdateManyWithWhereWithoutSectionInput[];
    deleteMany?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
};
export type StudentEnrollmentCreateNestedManyWithoutStudentInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutStudentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutStudentInput> | Prisma.StudentEnrollmentCreateWithoutStudentInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutStudentInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutStudentInput | Prisma.StudentEnrollmentCreateOrConnectWithoutStudentInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyStudentInputEnvelope;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
};
export type StudentEnrollmentUncheckedCreateNestedManyWithoutStudentInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutStudentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutStudentInput> | Prisma.StudentEnrollmentCreateWithoutStudentInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutStudentInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutStudentInput | Prisma.StudentEnrollmentCreateOrConnectWithoutStudentInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyStudentInputEnvelope;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
};
export type StudentEnrollmentUpdateManyWithoutStudentNestedInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutStudentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutStudentInput> | Prisma.StudentEnrollmentCreateWithoutStudentInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutStudentInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutStudentInput | Prisma.StudentEnrollmentCreateOrConnectWithoutStudentInput[];
    upsert?: Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutStudentInput | Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutStudentInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyStudentInputEnvelope;
    set?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    disconnect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    delete?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    update?: Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutStudentInput | Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutStudentInput[];
    updateMany?: Prisma.StudentEnrollmentUpdateManyWithWhereWithoutStudentInput | Prisma.StudentEnrollmentUpdateManyWithWhereWithoutStudentInput[];
    deleteMany?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
};
export type StudentEnrollmentUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutStudentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutStudentInput> | Prisma.StudentEnrollmentCreateWithoutStudentInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutStudentInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutStudentInput | Prisma.StudentEnrollmentCreateOrConnectWithoutStudentInput[];
    upsert?: Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutStudentInput | Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutStudentInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyStudentInputEnvelope;
    set?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    disconnect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    delete?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    update?: Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutStudentInput | Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutStudentInput[];
    updateMany?: Prisma.StudentEnrollmentUpdateManyWithWhereWithoutStudentInput | Prisma.StudentEnrollmentUpdateManyWithWhereWithoutStudentInput[];
    deleteMany?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
};
export type StudentEnrollmentCreateNestedOneWithoutNextEnrollmentsInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutNextEnrollmentsInput, Prisma.StudentEnrollmentUncheckedCreateWithoutNextEnrollmentsInput>;
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutNextEnrollmentsInput;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput;
};
export type StudentEnrollmentCreateNestedManyWithoutPreviousEnrollmentInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutPreviousEnrollmentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutPreviousEnrollmentInput> | Prisma.StudentEnrollmentCreateWithoutPreviousEnrollmentInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutPreviousEnrollmentInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutPreviousEnrollmentInput | Prisma.StudentEnrollmentCreateOrConnectWithoutPreviousEnrollmentInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyPreviousEnrollmentInputEnvelope;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
};
export type StudentEnrollmentUncheckedCreateNestedManyWithoutPreviousEnrollmentInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutPreviousEnrollmentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutPreviousEnrollmentInput> | Prisma.StudentEnrollmentCreateWithoutPreviousEnrollmentInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutPreviousEnrollmentInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutPreviousEnrollmentInput | Prisma.StudentEnrollmentCreateOrConnectWithoutPreviousEnrollmentInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyPreviousEnrollmentInputEnvelope;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
};
export type EnumEnrollmentStatusFieldUpdateOperationsInput = {
    set?: $Enums.EnrollmentStatus;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type StudentEnrollmentUpdateOneWithoutNextEnrollmentsNestedInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutNextEnrollmentsInput, Prisma.StudentEnrollmentUncheckedCreateWithoutNextEnrollmentsInput>;
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutNextEnrollmentsInput;
    upsert?: Prisma.StudentEnrollmentUpsertWithoutNextEnrollmentsInput;
    disconnect?: Prisma.StudentEnrollmentWhereInput | boolean;
    delete?: Prisma.StudentEnrollmentWhereInput | boolean;
    connect?: Prisma.StudentEnrollmentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StudentEnrollmentUpdateToOneWithWhereWithoutNextEnrollmentsInput, Prisma.StudentEnrollmentUpdateWithoutNextEnrollmentsInput>, Prisma.StudentEnrollmentUncheckedUpdateWithoutNextEnrollmentsInput>;
};
export type StudentEnrollmentUpdateManyWithoutPreviousEnrollmentNestedInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutPreviousEnrollmentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutPreviousEnrollmentInput> | Prisma.StudentEnrollmentCreateWithoutPreviousEnrollmentInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutPreviousEnrollmentInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutPreviousEnrollmentInput | Prisma.StudentEnrollmentCreateOrConnectWithoutPreviousEnrollmentInput[];
    upsert?: Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutPreviousEnrollmentInput | Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutPreviousEnrollmentInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyPreviousEnrollmentInputEnvelope;
    set?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    disconnect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    delete?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    update?: Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutPreviousEnrollmentInput | Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutPreviousEnrollmentInput[];
    updateMany?: Prisma.StudentEnrollmentUpdateManyWithWhereWithoutPreviousEnrollmentInput | Prisma.StudentEnrollmentUpdateManyWithWhereWithoutPreviousEnrollmentInput[];
    deleteMany?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
};
export type StudentEnrollmentUncheckedUpdateManyWithoutPreviousEnrollmentNestedInput = {
    create?: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutPreviousEnrollmentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutPreviousEnrollmentInput> | Prisma.StudentEnrollmentCreateWithoutPreviousEnrollmentInput[] | Prisma.StudentEnrollmentUncheckedCreateWithoutPreviousEnrollmentInput[];
    connectOrCreate?: Prisma.StudentEnrollmentCreateOrConnectWithoutPreviousEnrollmentInput | Prisma.StudentEnrollmentCreateOrConnectWithoutPreviousEnrollmentInput[];
    upsert?: Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutPreviousEnrollmentInput | Prisma.StudentEnrollmentUpsertWithWhereUniqueWithoutPreviousEnrollmentInput[];
    createMany?: Prisma.StudentEnrollmentCreateManyPreviousEnrollmentInputEnvelope;
    set?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    disconnect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    delete?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    connect?: Prisma.StudentEnrollmentWhereUniqueInput | Prisma.StudentEnrollmentWhereUniqueInput[];
    update?: Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutPreviousEnrollmentInput | Prisma.StudentEnrollmentUpdateWithWhereUniqueWithoutPreviousEnrollmentInput[];
    updateMany?: Prisma.StudentEnrollmentUpdateManyWithWhereWithoutPreviousEnrollmentInput | Prisma.StudentEnrollmentUpdateManyWithWhereWithoutPreviousEnrollmentInput[];
    deleteMany?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
};
export type StudentEnrollmentCreateWithoutSchoolInput = {
    id?: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    student: Prisma.StudentCreateNestedOneWithoutEnrollmentsInput;
    academicYear: Prisma.AcademicYearCreateNestedOneWithoutEnrollmentsInput;
    section: Prisma.SectionCreateNestedOneWithoutEnrollmentsInput;
    previousEnrollment?: Prisma.StudentEnrollmentCreateNestedOneWithoutNextEnrollmentsInput;
    nextEnrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentUncheckedCreateWithoutSchoolInput = {
    id?: string;
    studentId: string;
    academicYearId: string;
    sectionId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    previousEnrollmentId?: string | null;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentCreateOrConnectWithoutSchoolInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSchoolInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSchoolInput>;
};
export type StudentEnrollmentCreateManySchoolInputEnvelope = {
    data: Prisma.StudentEnrollmentCreateManySchoolInput | Prisma.StudentEnrollmentCreateManySchoolInput[];
    skipDuplicates?: boolean;
};
export type StudentEnrollmentUpsertWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutSchoolInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutSchoolInput>;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSchoolInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSchoolInput>;
};
export type StudentEnrollmentUpdateWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutSchoolInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutSchoolInput>;
};
export type StudentEnrollmentUpdateManyWithWhereWithoutSchoolInput = {
    where: Prisma.StudentEnrollmentScalarWhereInput;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateManyMutationInput, Prisma.StudentEnrollmentUncheckedUpdateManyWithoutSchoolInput>;
};
export type StudentEnrollmentScalarWhereInput = {
    AND?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
    OR?: Prisma.StudentEnrollmentScalarWhereInput[];
    NOT?: Prisma.StudentEnrollmentScalarWhereInput | Prisma.StudentEnrollmentScalarWhereInput[];
    id?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    schoolId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    studentId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    academicYearId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    sectionId?: Prisma.UuidFilter<"StudentEnrollment"> | string;
    rollNumberEncrypted?: Prisma.StringNullableFilter<"StudentEnrollment"> | string | null;
    status?: Prisma.EnumEnrollmentStatusFilter<"StudentEnrollment"> | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.UuidNullableFilter<"StudentEnrollment"> | string | null;
    effectiveFrom?: Prisma.DateTimeFilter<"StudentEnrollment"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"StudentEnrollment"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"StudentEnrollment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StudentEnrollment"> | Date | string;
};
export type StudentEnrollmentCreateWithoutAcademicYearInput = {
    id?: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutStudentEnrollmentsInput;
    student: Prisma.StudentCreateNestedOneWithoutEnrollmentsInput;
    section: Prisma.SectionCreateNestedOneWithoutEnrollmentsInput;
    previousEnrollment?: Prisma.StudentEnrollmentCreateNestedOneWithoutNextEnrollmentsInput;
    nextEnrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentUncheckedCreateWithoutAcademicYearInput = {
    id?: string;
    studentId: string;
    sectionId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    previousEnrollmentId?: string | null;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentCreateOrConnectWithoutAcademicYearInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutAcademicYearInput, Prisma.StudentEnrollmentUncheckedCreateWithoutAcademicYearInput>;
};
export type StudentEnrollmentCreateManyAcademicYearInputEnvelope = {
    data: Prisma.StudentEnrollmentCreateManyAcademicYearInput | Prisma.StudentEnrollmentCreateManyAcademicYearInput[];
    skipDuplicates?: boolean;
};
export type StudentEnrollmentUpsertWithWhereUniqueWithoutAcademicYearInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutAcademicYearInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutAcademicYearInput>;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutAcademicYearInput, Prisma.StudentEnrollmentUncheckedCreateWithoutAcademicYearInput>;
};
export type StudentEnrollmentUpdateWithWhereUniqueWithoutAcademicYearInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutAcademicYearInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutAcademicYearInput>;
};
export type StudentEnrollmentUpdateManyWithWhereWithoutAcademicYearInput = {
    where: Prisma.StudentEnrollmentScalarWhereInput;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateManyMutationInput, Prisma.StudentEnrollmentUncheckedUpdateManyWithoutAcademicYearInput>;
};
export type StudentEnrollmentCreateWithoutSectionInput = {
    id?: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutStudentEnrollmentsInput;
    student: Prisma.StudentCreateNestedOneWithoutEnrollmentsInput;
    academicYear: Prisma.AcademicYearCreateNestedOneWithoutEnrollmentsInput;
    previousEnrollment?: Prisma.StudentEnrollmentCreateNestedOneWithoutNextEnrollmentsInput;
    nextEnrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentUncheckedCreateWithoutSectionInput = {
    id?: string;
    studentId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    previousEnrollmentId?: string | null;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentCreateOrConnectWithoutSectionInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSectionInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSectionInput>;
};
export type StudentEnrollmentCreateManySectionInputEnvelope = {
    data: Prisma.StudentEnrollmentCreateManySectionInput | Prisma.StudentEnrollmentCreateManySectionInput[];
    skipDuplicates?: boolean;
};
export type StudentEnrollmentUpsertWithWhereUniqueWithoutSectionInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutSectionInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutSectionInput>;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutSectionInput, Prisma.StudentEnrollmentUncheckedCreateWithoutSectionInput>;
};
export type StudentEnrollmentUpdateWithWhereUniqueWithoutSectionInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutSectionInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutSectionInput>;
};
export type StudentEnrollmentUpdateManyWithWhereWithoutSectionInput = {
    where: Prisma.StudentEnrollmentScalarWhereInput;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateManyMutationInput, Prisma.StudentEnrollmentUncheckedUpdateManyWithoutSectionInput>;
};
export type StudentEnrollmentCreateWithoutStudentInput = {
    id?: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutStudentEnrollmentsInput;
    academicYear: Prisma.AcademicYearCreateNestedOneWithoutEnrollmentsInput;
    section: Prisma.SectionCreateNestedOneWithoutEnrollmentsInput;
    previousEnrollment?: Prisma.StudentEnrollmentCreateNestedOneWithoutNextEnrollmentsInput;
    nextEnrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentUncheckedCreateWithoutStudentInput = {
    id?: string;
    academicYearId: string;
    sectionId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    previousEnrollmentId?: string | null;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentCreateOrConnectWithoutStudentInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutStudentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutStudentInput>;
};
export type StudentEnrollmentCreateManyStudentInputEnvelope = {
    data: Prisma.StudentEnrollmentCreateManyStudentInput | Prisma.StudentEnrollmentCreateManyStudentInput[];
    skipDuplicates?: boolean;
};
export type StudentEnrollmentUpsertWithWhereUniqueWithoutStudentInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutStudentInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutStudentInput>;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutStudentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutStudentInput>;
};
export type StudentEnrollmentUpdateWithWhereUniqueWithoutStudentInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutStudentInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutStudentInput>;
};
export type StudentEnrollmentUpdateManyWithWhereWithoutStudentInput = {
    where: Prisma.StudentEnrollmentScalarWhereInput;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateManyMutationInput, Prisma.StudentEnrollmentUncheckedUpdateManyWithoutStudentInput>;
};
export type StudentEnrollmentCreateWithoutNextEnrollmentsInput = {
    id?: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutStudentEnrollmentsInput;
    student: Prisma.StudentCreateNestedOneWithoutEnrollmentsInput;
    academicYear: Prisma.AcademicYearCreateNestedOneWithoutEnrollmentsInput;
    section: Prisma.SectionCreateNestedOneWithoutEnrollmentsInput;
    previousEnrollment?: Prisma.StudentEnrollmentCreateNestedOneWithoutNextEnrollmentsInput;
};
export type StudentEnrollmentUncheckedCreateWithoutNextEnrollmentsInput = {
    id?: string;
    schoolId: string;
    studentId: string;
    academicYearId: string;
    sectionId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    previousEnrollmentId?: string | null;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StudentEnrollmentCreateOrConnectWithoutNextEnrollmentsInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutNextEnrollmentsInput, Prisma.StudentEnrollmentUncheckedCreateWithoutNextEnrollmentsInput>;
};
export type StudentEnrollmentCreateWithoutPreviousEnrollmentInput = {
    id?: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutStudentEnrollmentsInput;
    student: Prisma.StudentCreateNestedOneWithoutEnrollmentsInput;
    academicYear: Prisma.AcademicYearCreateNestedOneWithoutEnrollmentsInput;
    section: Prisma.SectionCreateNestedOneWithoutEnrollmentsInput;
    nextEnrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentUncheckedCreateWithoutPreviousEnrollmentInput = {
    id?: string;
    academicYearId: string;
    sectionId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutPreviousEnrollmentInput;
};
export type StudentEnrollmentCreateOrConnectWithoutPreviousEnrollmentInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutPreviousEnrollmentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutPreviousEnrollmentInput>;
};
export type StudentEnrollmentCreateManyPreviousEnrollmentInputEnvelope = {
    data: Prisma.StudentEnrollmentCreateManyPreviousEnrollmentInput | Prisma.StudentEnrollmentCreateManyPreviousEnrollmentInput[];
    skipDuplicates?: boolean;
};
export type StudentEnrollmentUpsertWithoutNextEnrollmentsInput = {
    update: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutNextEnrollmentsInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutNextEnrollmentsInput>;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutNextEnrollmentsInput, Prisma.StudentEnrollmentUncheckedCreateWithoutNextEnrollmentsInput>;
    where?: Prisma.StudentEnrollmentWhereInput;
};
export type StudentEnrollmentUpdateToOneWithWhereWithoutNextEnrollmentsInput = {
    where?: Prisma.StudentEnrollmentWhereInput;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutNextEnrollmentsInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutNextEnrollmentsInput>;
};
export type StudentEnrollmentUpdateWithoutNextEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutStudentEnrollmentsNestedInput;
    student?: Prisma.StudentUpdateOneRequiredWithoutEnrollmentsNestedInput;
    academicYear?: Prisma.AcademicYearUpdateOneRequiredWithoutEnrollmentsNestedInput;
    section?: Prisma.SectionUpdateOneRequiredWithoutEnrollmentsNestedInput;
    previousEnrollment?: Prisma.StudentEnrollmentUpdateOneWithoutNextEnrollmentsNestedInput;
};
export type StudentEnrollmentUncheckedUpdateWithoutNextEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StudentEnrollmentUpsertWithWhereUniqueWithoutPreviousEnrollmentInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutPreviousEnrollmentInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutPreviousEnrollmentInput>;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateWithoutPreviousEnrollmentInput, Prisma.StudentEnrollmentUncheckedCreateWithoutPreviousEnrollmentInput>;
};
export type StudentEnrollmentUpdateWithWhereUniqueWithoutPreviousEnrollmentInput = {
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateWithoutPreviousEnrollmentInput, Prisma.StudentEnrollmentUncheckedUpdateWithoutPreviousEnrollmentInput>;
};
export type StudentEnrollmentUpdateManyWithWhereWithoutPreviousEnrollmentInput = {
    where: Prisma.StudentEnrollmentScalarWhereInput;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateManyMutationInput, Prisma.StudentEnrollmentUncheckedUpdateManyWithoutPreviousEnrollmentInput>;
};
export type StudentEnrollmentCreateManySchoolInput = {
    id?: string;
    studentId: string;
    academicYearId: string;
    sectionId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    previousEnrollmentId?: string | null;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StudentEnrollmentUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    student?: Prisma.StudentUpdateOneRequiredWithoutEnrollmentsNestedInput;
    academicYear?: Prisma.AcademicYearUpdateOneRequiredWithoutEnrollmentsNestedInput;
    section?: Prisma.SectionUpdateOneRequiredWithoutEnrollmentsNestedInput;
    previousEnrollment?: Prisma.StudentEnrollmentUpdateOneWithoutNextEnrollmentsNestedInput;
    nextEnrollments?: Prisma.StudentEnrollmentUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentUncheckedUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentUncheckedUpdateManyWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StudentEnrollmentCreateManyAcademicYearInput = {
    id?: string;
    studentId: string;
    sectionId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    previousEnrollmentId?: string | null;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StudentEnrollmentUpdateWithoutAcademicYearInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutStudentEnrollmentsNestedInput;
    student?: Prisma.StudentUpdateOneRequiredWithoutEnrollmentsNestedInput;
    section?: Prisma.SectionUpdateOneRequiredWithoutEnrollmentsNestedInput;
    previousEnrollment?: Prisma.StudentEnrollmentUpdateOneWithoutNextEnrollmentsNestedInput;
    nextEnrollments?: Prisma.StudentEnrollmentUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentUncheckedUpdateWithoutAcademicYearInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentUncheckedUpdateManyWithoutAcademicYearInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StudentEnrollmentCreateManySectionInput = {
    id?: string;
    studentId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    previousEnrollmentId?: string | null;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StudentEnrollmentUpdateWithoutSectionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutStudentEnrollmentsNestedInput;
    student?: Prisma.StudentUpdateOneRequiredWithoutEnrollmentsNestedInput;
    academicYear?: Prisma.AcademicYearUpdateOneRequiredWithoutEnrollmentsNestedInput;
    previousEnrollment?: Prisma.StudentEnrollmentUpdateOneWithoutNextEnrollmentsNestedInput;
    nextEnrollments?: Prisma.StudentEnrollmentUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentUncheckedUpdateWithoutSectionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentUncheckedUpdateManyWithoutSectionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    studentId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StudentEnrollmentCreateManyStudentInput = {
    id?: string;
    academicYearId: string;
    sectionId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    previousEnrollmentId?: string | null;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StudentEnrollmentUpdateWithoutStudentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutStudentEnrollmentsNestedInput;
    academicYear?: Prisma.AcademicYearUpdateOneRequiredWithoutEnrollmentsNestedInput;
    section?: Prisma.SectionUpdateOneRequiredWithoutEnrollmentsNestedInput;
    previousEnrollment?: Prisma.StudentEnrollmentUpdateOneWithoutNextEnrollmentsNestedInput;
    nextEnrollments?: Prisma.StudentEnrollmentUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentUncheckedUpdateWithoutStudentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentUncheckedUpdateManyWithoutStudentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    previousEnrollmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StudentEnrollmentCreateManyPreviousEnrollmentInput = {
    id?: string;
    academicYearId: string;
    sectionId: string;
    rollNumberEncrypted?: string | null;
    status?: $Enums.EnrollmentStatus;
    effectiveFrom?: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StudentEnrollmentUpdateWithoutPreviousEnrollmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutStudentEnrollmentsNestedInput;
    student?: Prisma.StudentUpdateOneRequiredWithoutEnrollmentsNestedInput;
    academicYear?: Prisma.AcademicYearUpdateOneRequiredWithoutEnrollmentsNestedInput;
    section?: Prisma.SectionUpdateOneRequiredWithoutEnrollmentsNestedInput;
    nextEnrollments?: Prisma.StudentEnrollmentUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentUncheckedUpdateWithoutPreviousEnrollmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    nextEnrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutPreviousEnrollmentNestedInput;
};
export type StudentEnrollmentUncheckedUpdateManyWithoutPreviousEnrollmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    academicYearId?: Prisma.StringFieldUpdateOperationsInput | string;
    sectionId?: Prisma.StringFieldUpdateOperationsInput | string;
    rollNumberEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumEnrollmentStatusFieldUpdateOperationsInput | $Enums.EnrollmentStatus;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StudentEnrollmentCountOutputType = {
    nextEnrollments: number;
};
export type StudentEnrollmentCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    nextEnrollments?: boolean | StudentEnrollmentCountOutputTypeCountNextEnrollmentsArgs;
};
export type StudentEnrollmentCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentCountOutputTypeSelect<ExtArgs> | null;
};
export type StudentEnrollmentCountOutputTypeCountNextEnrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentEnrollmentWhereInput;
};
export type StudentEnrollmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    studentId?: boolean;
    academicYearId?: boolean;
    sectionId?: boolean;
    rollNumberEncrypted?: boolean;
    status?: boolean;
    previousEnrollmentId?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
    previousEnrollment?: boolean | Prisma.StudentEnrollment$previousEnrollmentArgs<ExtArgs>;
    nextEnrollments?: boolean | Prisma.StudentEnrollment$nextEnrollmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.StudentEnrollmentCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["studentEnrollment"]>;
export type StudentEnrollmentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    studentId?: boolean;
    academicYearId?: boolean;
    sectionId?: boolean;
    rollNumberEncrypted?: boolean;
    status?: boolean;
    previousEnrollmentId?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
    previousEnrollment?: boolean | Prisma.StudentEnrollment$previousEnrollmentArgs<ExtArgs>;
}, ExtArgs["result"]["studentEnrollment"]>;
export type StudentEnrollmentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    studentId?: boolean;
    academicYearId?: boolean;
    sectionId?: boolean;
    rollNumberEncrypted?: boolean;
    status?: boolean;
    previousEnrollmentId?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
    previousEnrollment?: boolean | Prisma.StudentEnrollment$previousEnrollmentArgs<ExtArgs>;
}, ExtArgs["result"]["studentEnrollment"]>;
export type StudentEnrollmentSelectScalar = {
    id?: boolean;
    schoolId?: boolean;
    studentId?: boolean;
    academicYearId?: boolean;
    sectionId?: boolean;
    rollNumberEncrypted?: boolean;
    status?: boolean;
    previousEnrollmentId?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type StudentEnrollmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "schoolId" | "studentId" | "academicYearId" | "sectionId" | "rollNumberEncrypted" | "status" | "previousEnrollmentId" | "effectiveFrom" | "effectiveTo" | "createdAt" | "updatedAt", ExtArgs["result"]["studentEnrollment"]>;
export type StudentEnrollmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
    previousEnrollment?: boolean | Prisma.StudentEnrollment$previousEnrollmentArgs<ExtArgs>;
    nextEnrollments?: boolean | Prisma.StudentEnrollment$nextEnrollmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.StudentEnrollmentCountOutputTypeDefaultArgs<ExtArgs>;
};
export type StudentEnrollmentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
    previousEnrollment?: boolean | Prisma.StudentEnrollment$previousEnrollmentArgs<ExtArgs>;
};
export type StudentEnrollmentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    student?: boolean | Prisma.StudentDefaultArgs<ExtArgs>;
    academicYear?: boolean | Prisma.AcademicYearDefaultArgs<ExtArgs>;
    section?: boolean | Prisma.SectionDefaultArgs<ExtArgs>;
    previousEnrollment?: boolean | Prisma.StudentEnrollment$previousEnrollmentArgs<ExtArgs>;
};
export type $StudentEnrollmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "StudentEnrollment";
    objects: {
        school: Prisma.$SchoolPayload<ExtArgs>;
        student: Prisma.$StudentPayload<ExtArgs>;
        academicYear: Prisma.$AcademicYearPayload<ExtArgs>;
        section: Prisma.$SectionPayload<ExtArgs>;
        previousEnrollment: Prisma.$StudentEnrollmentPayload<ExtArgs> | null;
        nextEnrollments: Prisma.$StudentEnrollmentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        schoolId: string;
        studentId: string;
        academicYearId: string;
        sectionId: string;
        rollNumberEncrypted: string | null;
        status: $Enums.EnrollmentStatus;
        previousEnrollmentId: string | null;
        effectiveFrom: Date;
        effectiveTo: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["studentEnrollment"]>;
    composites: {};
};
export type StudentEnrollmentGetPayload<S extends boolean | null | undefined | StudentEnrollmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload, S>;
export type StudentEnrollmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StudentEnrollmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StudentEnrollmentCountAggregateInputType | true;
};
export interface StudentEnrollmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['StudentEnrollment'];
        meta: {
            name: 'StudentEnrollment';
        };
    };
    findUnique<T extends StudentEnrollmentFindUniqueArgs>(args: Prisma.SelectSubset<T, StudentEnrollmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StudentEnrollmentClient<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends StudentEnrollmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StudentEnrollmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StudentEnrollmentClient<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends StudentEnrollmentFindFirstArgs>(args?: Prisma.SelectSubset<T, StudentEnrollmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__StudentEnrollmentClient<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends StudentEnrollmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StudentEnrollmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StudentEnrollmentClient<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends StudentEnrollmentFindManyArgs>(args?: Prisma.SelectSubset<T, StudentEnrollmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends StudentEnrollmentCreateArgs>(args: Prisma.SelectSubset<T, StudentEnrollmentCreateArgs<ExtArgs>>): Prisma.Prisma__StudentEnrollmentClient<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends StudentEnrollmentCreateManyArgs>(args?: Prisma.SelectSubset<T, StudentEnrollmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends StudentEnrollmentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, StudentEnrollmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends StudentEnrollmentDeleteArgs>(args: Prisma.SelectSubset<T, StudentEnrollmentDeleteArgs<ExtArgs>>): Prisma.Prisma__StudentEnrollmentClient<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends StudentEnrollmentUpdateArgs>(args: Prisma.SelectSubset<T, StudentEnrollmentUpdateArgs<ExtArgs>>): Prisma.Prisma__StudentEnrollmentClient<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends StudentEnrollmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, StudentEnrollmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends StudentEnrollmentUpdateManyArgs>(args: Prisma.SelectSubset<T, StudentEnrollmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends StudentEnrollmentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, StudentEnrollmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends StudentEnrollmentUpsertArgs>(args: Prisma.SelectSubset<T, StudentEnrollmentUpsertArgs<ExtArgs>>): Prisma.Prisma__StudentEnrollmentClient<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends StudentEnrollmentCountArgs>(args?: Prisma.Subset<T, StudentEnrollmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StudentEnrollmentCountAggregateOutputType> : number>;
    aggregate<T extends StudentEnrollmentAggregateArgs>(args: Prisma.Subset<T, StudentEnrollmentAggregateArgs>): Prisma.PrismaPromise<GetStudentEnrollmentAggregateType<T>>;
    groupBy<T extends StudentEnrollmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StudentEnrollmentGroupByArgs['orderBy'];
    } : {
        orderBy?: StudentEnrollmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StudentEnrollmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentEnrollmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: StudentEnrollmentFieldRefs;
}
export interface Prisma__StudentEnrollmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    school<T extends Prisma.SchoolDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolDefaultArgs<ExtArgs>>): Prisma.Prisma__SchoolClient<runtime.Types.Result.GetResult<Prisma.$SchoolPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    student<T extends Prisma.StudentDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StudentDefaultArgs<ExtArgs>>): Prisma.Prisma__StudentClient<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    academicYear<T extends Prisma.AcademicYearDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AcademicYearDefaultArgs<ExtArgs>>): Prisma.Prisma__AcademicYearClient<runtime.Types.Result.GetResult<Prisma.$AcademicYearPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    section<T extends Prisma.SectionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SectionDefaultArgs<ExtArgs>>): Prisma.Prisma__SectionClient<runtime.Types.Result.GetResult<Prisma.$SectionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    previousEnrollment<T extends Prisma.StudentEnrollment$previousEnrollmentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StudentEnrollment$previousEnrollmentArgs<ExtArgs>>): Prisma.Prisma__StudentEnrollmentClient<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    nextEnrollments<T extends Prisma.StudentEnrollment$nextEnrollmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StudentEnrollment$nextEnrollmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface StudentEnrollmentFieldRefs {
    readonly id: Prisma.FieldRef<"StudentEnrollment", 'String'>;
    readonly schoolId: Prisma.FieldRef<"StudentEnrollment", 'String'>;
    readonly studentId: Prisma.FieldRef<"StudentEnrollment", 'String'>;
    readonly academicYearId: Prisma.FieldRef<"StudentEnrollment", 'String'>;
    readonly sectionId: Prisma.FieldRef<"StudentEnrollment", 'String'>;
    readonly rollNumberEncrypted: Prisma.FieldRef<"StudentEnrollment", 'String'>;
    readonly status: Prisma.FieldRef<"StudentEnrollment", 'EnrollmentStatus'>;
    readonly previousEnrollmentId: Prisma.FieldRef<"StudentEnrollment", 'String'>;
    readonly effectiveFrom: Prisma.FieldRef<"StudentEnrollment", 'DateTime'>;
    readonly effectiveTo: Prisma.FieldRef<"StudentEnrollment", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"StudentEnrollment", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"StudentEnrollment", 'DateTime'>;
}
export type StudentEnrollmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentSelect<ExtArgs> | null;
    omit?: Prisma.StudentEnrollmentOmit<ExtArgs> | null;
    include?: Prisma.StudentEnrollmentInclude<ExtArgs> | null;
    where: Prisma.StudentEnrollmentWhereUniqueInput;
};
export type StudentEnrollmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentSelect<ExtArgs> | null;
    omit?: Prisma.StudentEnrollmentOmit<ExtArgs> | null;
    include?: Prisma.StudentEnrollmentInclude<ExtArgs> | null;
    where: Prisma.StudentEnrollmentWhereUniqueInput;
};
export type StudentEnrollmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type StudentEnrollmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type StudentEnrollmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type StudentEnrollmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentSelect<ExtArgs> | null;
    omit?: Prisma.StudentEnrollmentOmit<ExtArgs> | null;
    include?: Prisma.StudentEnrollmentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StudentEnrollmentCreateInput, Prisma.StudentEnrollmentUncheckedCreateInput>;
};
export type StudentEnrollmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.StudentEnrollmentCreateManyInput | Prisma.StudentEnrollmentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type StudentEnrollmentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StudentEnrollmentOmit<ExtArgs> | null;
    data: Prisma.StudentEnrollmentCreateManyInput | Prisma.StudentEnrollmentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.StudentEnrollmentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type StudentEnrollmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentSelect<ExtArgs> | null;
    omit?: Prisma.StudentEnrollmentOmit<ExtArgs> | null;
    include?: Prisma.StudentEnrollmentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateInput, Prisma.StudentEnrollmentUncheckedUpdateInput>;
    where: Prisma.StudentEnrollmentWhereUniqueInput;
};
export type StudentEnrollmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateManyMutationInput, Prisma.StudentEnrollmentUncheckedUpdateManyInput>;
    where?: Prisma.StudentEnrollmentWhereInput;
    limit?: number;
};
export type StudentEnrollmentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StudentEnrollmentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StudentEnrollmentUpdateManyMutationInput, Prisma.StudentEnrollmentUncheckedUpdateManyInput>;
    where?: Prisma.StudentEnrollmentWhereInput;
    limit?: number;
    include?: Prisma.StudentEnrollmentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type StudentEnrollmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentSelect<ExtArgs> | null;
    omit?: Prisma.StudentEnrollmentOmit<ExtArgs> | null;
    include?: Prisma.StudentEnrollmentInclude<ExtArgs> | null;
    where: Prisma.StudentEnrollmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentEnrollmentCreateInput, Prisma.StudentEnrollmentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.StudentEnrollmentUpdateInput, Prisma.StudentEnrollmentUncheckedUpdateInput>;
};
export type StudentEnrollmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentSelect<ExtArgs> | null;
    omit?: Prisma.StudentEnrollmentOmit<ExtArgs> | null;
    include?: Prisma.StudentEnrollmentInclude<ExtArgs> | null;
    where: Prisma.StudentEnrollmentWhereUniqueInput;
};
export type StudentEnrollmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentEnrollmentWhereInput;
    limit?: number;
};
export type StudentEnrollment$previousEnrollmentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentSelect<ExtArgs> | null;
    omit?: Prisma.StudentEnrollmentOmit<ExtArgs> | null;
    include?: Prisma.StudentEnrollmentInclude<ExtArgs> | null;
    where?: Prisma.StudentEnrollmentWhereInput;
};
export type StudentEnrollment$nextEnrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type StudentEnrollmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentEnrollmentSelect<ExtArgs> | null;
    omit?: Prisma.StudentEnrollmentOmit<ExtArgs> | null;
    include?: Prisma.StudentEnrollmentInclude<ExtArgs> | null;
};
