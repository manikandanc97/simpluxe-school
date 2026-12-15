import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type StudentModel = runtime.Types.Result.DefaultSelection<Prisma.$StudentPayload>;
export type AggregateStudent = {
    _count: StudentCountAggregateOutputType | null;
    _min: StudentMinAggregateOutputType | null;
    _max: StudentMaxAggregateOutputType | null;
};
export type StudentMinAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    admissionNoEncrypted: string | null;
    admissionNoHash: string | null;
    firstNameEncrypted: string | null;
    lastNameEncrypted: string | null;
    dateOfBirthEncrypted: string | null;
    status: $Enums.StudentStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type StudentMaxAggregateOutputType = {
    id: string | null;
    schoolId: string | null;
    admissionNoEncrypted: string | null;
    admissionNoHash: string | null;
    firstNameEncrypted: string | null;
    lastNameEncrypted: string | null;
    dateOfBirthEncrypted: string | null;
    status: $Enums.StudentStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type StudentCountAggregateOutputType = {
    id: number;
    schoolId: number;
    admissionNoEncrypted: number;
    admissionNoHash: number;
    firstNameEncrypted: number;
    lastNameEncrypted: number;
    dateOfBirthEncrypted: number;
    status: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type StudentMinAggregateInputType = {
    id?: true;
    schoolId?: true;
    admissionNoEncrypted?: true;
    admissionNoHash?: true;
    firstNameEncrypted?: true;
    lastNameEncrypted?: true;
    dateOfBirthEncrypted?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type StudentMaxAggregateInputType = {
    id?: true;
    schoolId?: true;
    admissionNoEncrypted?: true;
    admissionNoHash?: true;
    firstNameEncrypted?: true;
    lastNameEncrypted?: true;
    dateOfBirthEncrypted?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type StudentCountAggregateInputType = {
    id?: true;
    schoolId?: true;
    admissionNoEncrypted?: true;
    admissionNoHash?: true;
    firstNameEncrypted?: true;
    lastNameEncrypted?: true;
    dateOfBirthEncrypted?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type StudentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentWhereInput;
    orderBy?: Prisma.StudentOrderByWithRelationInput | Prisma.StudentOrderByWithRelationInput[];
    cursor?: Prisma.StudentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | StudentCountAggregateInputType;
    _min?: StudentMinAggregateInputType;
    _max?: StudentMaxAggregateInputType;
};
export type GetStudentAggregateType<T extends StudentAggregateArgs> = {
    [P in keyof T & keyof AggregateStudent]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStudent[P]> : Prisma.GetScalarType<T[P], AggregateStudent[P]>;
};
export type StudentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentWhereInput;
    orderBy?: Prisma.StudentOrderByWithAggregationInput | Prisma.StudentOrderByWithAggregationInput[];
    by: Prisma.StudentScalarFieldEnum[] | Prisma.StudentScalarFieldEnum;
    having?: Prisma.StudentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StudentCountAggregateInputType | true;
    _min?: StudentMinAggregateInputType;
    _max?: StudentMaxAggregateInputType;
};
export type StudentGroupByOutputType = {
    id: string;
    schoolId: string;
    admissionNoEncrypted: string;
    admissionNoHash: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted: string | null;
    status: $Enums.StudentStatus;
    createdAt: Date;
    updatedAt: Date;
    _count: StudentCountAggregateOutputType | null;
    _min: StudentMinAggregateOutputType | null;
    _max: StudentMaxAggregateOutputType | null;
};
export type GetStudentGroupByPayload<T extends StudentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StudentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StudentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StudentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StudentGroupByOutputType[P]>;
}>>;
export type StudentWhereInput = {
    AND?: Prisma.StudentWhereInput | Prisma.StudentWhereInput[];
    OR?: Prisma.StudentWhereInput[];
    NOT?: Prisma.StudentWhereInput | Prisma.StudentWhereInput[];
    id?: Prisma.UuidFilter<"Student"> | string;
    schoolId?: Prisma.UuidFilter<"Student"> | string;
    admissionNoEncrypted?: Prisma.StringFilter<"Student"> | string;
    admissionNoHash?: Prisma.StringFilter<"Student"> | string;
    firstNameEncrypted?: Prisma.StringFilter<"Student"> | string;
    lastNameEncrypted?: Prisma.StringFilter<"Student"> | string;
    dateOfBirthEncrypted?: Prisma.StringNullableFilter<"Student"> | string | null;
    status?: Prisma.EnumStudentStatusFilter<"Student"> | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFilter<"Student"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Student"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    enrollments?: Prisma.StudentEnrollmentListRelationFilter;
    parentLinks?: Prisma.ParentStudentListRelationFilter;
};
export type StudentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    admissionNoEncrypted?: Prisma.SortOrder;
    admissionNoHash?: Prisma.SortOrder;
    firstNameEncrypted?: Prisma.SortOrder;
    lastNameEncrypted?: Prisma.SortOrder;
    dateOfBirthEncrypted?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    school?: Prisma.SchoolOrderByWithRelationInput;
    enrollments?: Prisma.StudentEnrollmentOrderByRelationAggregateInput;
    parentLinks?: Prisma.ParentStudentOrderByRelationAggregateInput;
};
export type StudentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    schoolId_id?: Prisma.StudentSchoolIdIdCompoundUniqueInput;
    schoolId_admissionNoHash?: Prisma.StudentSchoolIdAdmissionNoHashCompoundUniqueInput;
    AND?: Prisma.StudentWhereInput | Prisma.StudentWhereInput[];
    OR?: Prisma.StudentWhereInput[];
    NOT?: Prisma.StudentWhereInput | Prisma.StudentWhereInput[];
    schoolId?: Prisma.UuidFilter<"Student"> | string;
    admissionNoEncrypted?: Prisma.StringFilter<"Student"> | string;
    admissionNoHash?: Prisma.StringFilter<"Student"> | string;
    firstNameEncrypted?: Prisma.StringFilter<"Student"> | string;
    lastNameEncrypted?: Prisma.StringFilter<"Student"> | string;
    dateOfBirthEncrypted?: Prisma.StringNullableFilter<"Student"> | string | null;
    status?: Prisma.EnumStudentStatusFilter<"Student"> | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFilter<"Student"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Student"> | Date | string;
    school?: Prisma.XOR<Prisma.SchoolScalarRelationFilter, Prisma.SchoolWhereInput>;
    enrollments?: Prisma.StudentEnrollmentListRelationFilter;
    parentLinks?: Prisma.ParentStudentListRelationFilter;
}, "id" | "schoolId_id" | "schoolId_admissionNoHash">;
export type StudentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    admissionNoEncrypted?: Prisma.SortOrder;
    admissionNoHash?: Prisma.SortOrder;
    firstNameEncrypted?: Prisma.SortOrder;
    lastNameEncrypted?: Prisma.SortOrder;
    dateOfBirthEncrypted?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.StudentCountOrderByAggregateInput;
    _max?: Prisma.StudentMaxOrderByAggregateInput;
    _min?: Prisma.StudentMinOrderByAggregateInput;
};
export type StudentScalarWhereWithAggregatesInput = {
    AND?: Prisma.StudentScalarWhereWithAggregatesInput | Prisma.StudentScalarWhereWithAggregatesInput[];
    OR?: Prisma.StudentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StudentScalarWhereWithAggregatesInput | Prisma.StudentScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Student"> | string;
    schoolId?: Prisma.UuidWithAggregatesFilter<"Student"> | string;
    admissionNoEncrypted?: Prisma.StringWithAggregatesFilter<"Student"> | string;
    admissionNoHash?: Prisma.StringWithAggregatesFilter<"Student"> | string;
    firstNameEncrypted?: Prisma.StringWithAggregatesFilter<"Student"> | string;
    lastNameEncrypted?: Prisma.StringWithAggregatesFilter<"Student"> | string;
    dateOfBirthEncrypted?: Prisma.StringNullableWithAggregatesFilter<"Student"> | string | null;
    status?: Prisma.EnumStudentStatusWithAggregatesFilter<"Student"> | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Student"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Student"> | Date | string;
};
export type StudentCreateInput = {
    id?: string;
    admissionNoEncrypted: string;
    admissionNoHash: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted?: string | null;
    status?: $Enums.StudentStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutStudentsInput;
    enrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutStudentInput;
    parentLinks?: Prisma.ParentStudentCreateNestedManyWithoutStudentInput;
};
export type StudentUncheckedCreateInput = {
    id?: string;
    schoolId: string;
    admissionNoEncrypted: string;
    admissionNoHash: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted?: string | null;
    status?: $Enums.StudentStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutStudentInput;
    parentLinks?: Prisma.ParentStudentUncheckedCreateNestedManyWithoutStudentInput;
};
export type StudentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoHash?: Prisma.StringFieldUpdateOperationsInput | string;
    firstNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    lastNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirthEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStudentStatusFieldUpdateOperationsInput | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutStudentsNestedInput;
    enrollments?: Prisma.StudentEnrollmentUpdateManyWithoutStudentNestedInput;
    parentLinks?: Prisma.ParentStudentUpdateManyWithoutStudentNestedInput;
};
export type StudentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoHash?: Prisma.StringFieldUpdateOperationsInput | string;
    firstNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    lastNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirthEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStudentStatusFieldUpdateOperationsInput | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutStudentNestedInput;
    parentLinks?: Prisma.ParentStudentUncheckedUpdateManyWithoutStudentNestedInput;
};
export type StudentCreateManyInput = {
    id?: string;
    schoolId: string;
    admissionNoEncrypted: string;
    admissionNoHash: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted?: string | null;
    status?: $Enums.StudentStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StudentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoHash?: Prisma.StringFieldUpdateOperationsInput | string;
    firstNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    lastNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirthEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStudentStatusFieldUpdateOperationsInput | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StudentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoHash?: Prisma.StringFieldUpdateOperationsInput | string;
    firstNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    lastNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirthEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStudentStatusFieldUpdateOperationsInput | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StudentListRelationFilter = {
    every?: Prisma.StudentWhereInput;
    some?: Prisma.StudentWhereInput;
    none?: Prisma.StudentWhereInput;
};
export type StudentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StudentSchoolIdIdCompoundUniqueInput = {
    schoolId: string;
    id: string;
};
export type StudentSchoolIdAdmissionNoHashCompoundUniqueInput = {
    schoolId: string;
    admissionNoHash: string;
};
export type StudentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    admissionNoEncrypted?: Prisma.SortOrder;
    admissionNoHash?: Prisma.SortOrder;
    firstNameEncrypted?: Prisma.SortOrder;
    lastNameEncrypted?: Prisma.SortOrder;
    dateOfBirthEncrypted?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type StudentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    admissionNoEncrypted?: Prisma.SortOrder;
    admissionNoHash?: Prisma.SortOrder;
    firstNameEncrypted?: Prisma.SortOrder;
    lastNameEncrypted?: Prisma.SortOrder;
    dateOfBirthEncrypted?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type StudentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    schoolId?: Prisma.SortOrder;
    admissionNoEncrypted?: Prisma.SortOrder;
    admissionNoHash?: Prisma.SortOrder;
    firstNameEncrypted?: Prisma.SortOrder;
    lastNameEncrypted?: Prisma.SortOrder;
    dateOfBirthEncrypted?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type StudentScalarRelationFilter = {
    is?: Prisma.StudentWhereInput;
    isNot?: Prisma.StudentWhereInput;
};
export type StudentCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.StudentCreateWithoutSchoolInput, Prisma.StudentUncheckedCreateWithoutSchoolInput> | Prisma.StudentCreateWithoutSchoolInput[] | Prisma.StudentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.StudentCreateOrConnectWithoutSchoolInput | Prisma.StudentCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.StudentCreateManySchoolInputEnvelope;
    connect?: Prisma.StudentWhereUniqueInput | Prisma.StudentWhereUniqueInput[];
};
export type StudentUncheckedCreateNestedManyWithoutSchoolInput = {
    create?: Prisma.XOR<Prisma.StudentCreateWithoutSchoolInput, Prisma.StudentUncheckedCreateWithoutSchoolInput> | Prisma.StudentCreateWithoutSchoolInput[] | Prisma.StudentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.StudentCreateOrConnectWithoutSchoolInput | Prisma.StudentCreateOrConnectWithoutSchoolInput[];
    createMany?: Prisma.StudentCreateManySchoolInputEnvelope;
    connect?: Prisma.StudentWhereUniqueInput | Prisma.StudentWhereUniqueInput[];
};
export type StudentUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.StudentCreateWithoutSchoolInput, Prisma.StudentUncheckedCreateWithoutSchoolInput> | Prisma.StudentCreateWithoutSchoolInput[] | Prisma.StudentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.StudentCreateOrConnectWithoutSchoolInput | Prisma.StudentCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.StudentUpsertWithWhereUniqueWithoutSchoolInput | Prisma.StudentUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.StudentCreateManySchoolInputEnvelope;
    set?: Prisma.StudentWhereUniqueInput | Prisma.StudentWhereUniqueInput[];
    disconnect?: Prisma.StudentWhereUniqueInput | Prisma.StudentWhereUniqueInput[];
    delete?: Prisma.StudentWhereUniqueInput | Prisma.StudentWhereUniqueInput[];
    connect?: Prisma.StudentWhereUniqueInput | Prisma.StudentWhereUniqueInput[];
    update?: Prisma.StudentUpdateWithWhereUniqueWithoutSchoolInput | Prisma.StudentUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.StudentUpdateManyWithWhereWithoutSchoolInput | Prisma.StudentUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.StudentScalarWhereInput | Prisma.StudentScalarWhereInput[];
};
export type StudentUncheckedUpdateManyWithoutSchoolNestedInput = {
    create?: Prisma.XOR<Prisma.StudentCreateWithoutSchoolInput, Prisma.StudentUncheckedCreateWithoutSchoolInput> | Prisma.StudentCreateWithoutSchoolInput[] | Prisma.StudentUncheckedCreateWithoutSchoolInput[];
    connectOrCreate?: Prisma.StudentCreateOrConnectWithoutSchoolInput | Prisma.StudentCreateOrConnectWithoutSchoolInput[];
    upsert?: Prisma.StudentUpsertWithWhereUniqueWithoutSchoolInput | Prisma.StudentUpsertWithWhereUniqueWithoutSchoolInput[];
    createMany?: Prisma.StudentCreateManySchoolInputEnvelope;
    set?: Prisma.StudentWhereUniqueInput | Prisma.StudentWhereUniqueInput[];
    disconnect?: Prisma.StudentWhereUniqueInput | Prisma.StudentWhereUniqueInput[];
    delete?: Prisma.StudentWhereUniqueInput | Prisma.StudentWhereUniqueInput[];
    connect?: Prisma.StudentWhereUniqueInput | Prisma.StudentWhereUniqueInput[];
    update?: Prisma.StudentUpdateWithWhereUniqueWithoutSchoolInput | Prisma.StudentUpdateWithWhereUniqueWithoutSchoolInput[];
    updateMany?: Prisma.StudentUpdateManyWithWhereWithoutSchoolInput | Prisma.StudentUpdateManyWithWhereWithoutSchoolInput[];
    deleteMany?: Prisma.StudentScalarWhereInput | Prisma.StudentScalarWhereInput[];
};
export type EnumStudentStatusFieldUpdateOperationsInput = {
    set?: $Enums.StudentStatus;
};
export type StudentCreateNestedOneWithoutEnrollmentsInput = {
    create?: Prisma.XOR<Prisma.StudentCreateWithoutEnrollmentsInput, Prisma.StudentUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.StudentCreateOrConnectWithoutEnrollmentsInput;
    connect?: Prisma.StudentWhereUniqueInput;
};
export type StudentUpdateOneRequiredWithoutEnrollmentsNestedInput = {
    create?: Prisma.XOR<Prisma.StudentCreateWithoutEnrollmentsInput, Prisma.StudentUncheckedCreateWithoutEnrollmentsInput>;
    connectOrCreate?: Prisma.StudentCreateOrConnectWithoutEnrollmentsInput;
    upsert?: Prisma.StudentUpsertWithoutEnrollmentsInput;
    connect?: Prisma.StudentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StudentUpdateToOneWithWhereWithoutEnrollmentsInput, Prisma.StudentUpdateWithoutEnrollmentsInput>, Prisma.StudentUncheckedUpdateWithoutEnrollmentsInput>;
};
export type StudentCreateNestedOneWithoutParentLinksInput = {
    create?: Prisma.XOR<Prisma.StudentCreateWithoutParentLinksInput, Prisma.StudentUncheckedCreateWithoutParentLinksInput>;
    connectOrCreate?: Prisma.StudentCreateOrConnectWithoutParentLinksInput;
    connect?: Prisma.StudentWhereUniqueInput;
};
export type StudentUpdateOneRequiredWithoutParentLinksNestedInput = {
    create?: Prisma.XOR<Prisma.StudentCreateWithoutParentLinksInput, Prisma.StudentUncheckedCreateWithoutParentLinksInput>;
    connectOrCreate?: Prisma.StudentCreateOrConnectWithoutParentLinksInput;
    upsert?: Prisma.StudentUpsertWithoutParentLinksInput;
    connect?: Prisma.StudentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StudentUpdateToOneWithWhereWithoutParentLinksInput, Prisma.StudentUpdateWithoutParentLinksInput>, Prisma.StudentUncheckedUpdateWithoutParentLinksInput>;
};
export type StudentCreateWithoutSchoolInput = {
    id?: string;
    admissionNoEncrypted: string;
    admissionNoHash: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted?: string | null;
    status?: $Enums.StudentStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    enrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutStudentInput;
    parentLinks?: Prisma.ParentStudentCreateNestedManyWithoutStudentInput;
};
export type StudentUncheckedCreateWithoutSchoolInput = {
    id?: string;
    admissionNoEncrypted: string;
    admissionNoHash: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted?: string | null;
    status?: $Enums.StudentStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutStudentInput;
    parentLinks?: Prisma.ParentStudentUncheckedCreateNestedManyWithoutStudentInput;
};
export type StudentCreateOrConnectWithoutSchoolInput = {
    where: Prisma.StudentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentCreateWithoutSchoolInput, Prisma.StudentUncheckedCreateWithoutSchoolInput>;
};
export type StudentCreateManySchoolInputEnvelope = {
    data: Prisma.StudentCreateManySchoolInput | Prisma.StudentCreateManySchoolInput[];
    skipDuplicates?: boolean;
};
export type StudentUpsertWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.StudentWhereUniqueInput;
    update: Prisma.XOR<Prisma.StudentUpdateWithoutSchoolInput, Prisma.StudentUncheckedUpdateWithoutSchoolInput>;
    create: Prisma.XOR<Prisma.StudentCreateWithoutSchoolInput, Prisma.StudentUncheckedCreateWithoutSchoolInput>;
};
export type StudentUpdateWithWhereUniqueWithoutSchoolInput = {
    where: Prisma.StudentWhereUniqueInput;
    data: Prisma.XOR<Prisma.StudentUpdateWithoutSchoolInput, Prisma.StudentUncheckedUpdateWithoutSchoolInput>;
};
export type StudentUpdateManyWithWhereWithoutSchoolInput = {
    where: Prisma.StudentScalarWhereInput;
    data: Prisma.XOR<Prisma.StudentUpdateManyMutationInput, Prisma.StudentUncheckedUpdateManyWithoutSchoolInput>;
};
export type StudentScalarWhereInput = {
    AND?: Prisma.StudentScalarWhereInput | Prisma.StudentScalarWhereInput[];
    OR?: Prisma.StudentScalarWhereInput[];
    NOT?: Prisma.StudentScalarWhereInput | Prisma.StudentScalarWhereInput[];
    id?: Prisma.UuidFilter<"Student"> | string;
    schoolId?: Prisma.UuidFilter<"Student"> | string;
    admissionNoEncrypted?: Prisma.StringFilter<"Student"> | string;
    admissionNoHash?: Prisma.StringFilter<"Student"> | string;
    firstNameEncrypted?: Prisma.StringFilter<"Student"> | string;
    lastNameEncrypted?: Prisma.StringFilter<"Student"> | string;
    dateOfBirthEncrypted?: Prisma.StringNullableFilter<"Student"> | string | null;
    status?: Prisma.EnumStudentStatusFilter<"Student"> | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFilter<"Student"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Student"> | Date | string;
};
export type StudentCreateWithoutEnrollmentsInput = {
    id?: string;
    admissionNoEncrypted: string;
    admissionNoHash: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted?: string | null;
    status?: $Enums.StudentStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutStudentsInput;
    parentLinks?: Prisma.ParentStudentCreateNestedManyWithoutStudentInput;
};
export type StudentUncheckedCreateWithoutEnrollmentsInput = {
    id?: string;
    schoolId: string;
    admissionNoEncrypted: string;
    admissionNoHash: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted?: string | null;
    status?: $Enums.StudentStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedCreateNestedManyWithoutStudentInput;
};
export type StudentCreateOrConnectWithoutEnrollmentsInput = {
    where: Prisma.StudentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentCreateWithoutEnrollmentsInput, Prisma.StudentUncheckedCreateWithoutEnrollmentsInput>;
};
export type StudentUpsertWithoutEnrollmentsInput = {
    update: Prisma.XOR<Prisma.StudentUpdateWithoutEnrollmentsInput, Prisma.StudentUncheckedUpdateWithoutEnrollmentsInput>;
    create: Prisma.XOR<Prisma.StudentCreateWithoutEnrollmentsInput, Prisma.StudentUncheckedCreateWithoutEnrollmentsInput>;
    where?: Prisma.StudentWhereInput;
};
export type StudentUpdateToOneWithWhereWithoutEnrollmentsInput = {
    where?: Prisma.StudentWhereInput;
    data: Prisma.XOR<Prisma.StudentUpdateWithoutEnrollmentsInput, Prisma.StudentUncheckedUpdateWithoutEnrollmentsInput>;
};
export type StudentUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoHash?: Prisma.StringFieldUpdateOperationsInput | string;
    firstNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    lastNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirthEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStudentStatusFieldUpdateOperationsInput | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutStudentsNestedInput;
    parentLinks?: Prisma.ParentStudentUpdateManyWithoutStudentNestedInput;
};
export type StudentUncheckedUpdateWithoutEnrollmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoHash?: Prisma.StringFieldUpdateOperationsInput | string;
    firstNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    lastNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirthEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStudentStatusFieldUpdateOperationsInput | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    parentLinks?: Prisma.ParentStudentUncheckedUpdateManyWithoutStudentNestedInput;
};
export type StudentCreateWithoutParentLinksInput = {
    id?: string;
    admissionNoEncrypted: string;
    admissionNoHash: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted?: string | null;
    status?: $Enums.StudentStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    school: Prisma.SchoolCreateNestedOneWithoutStudentsInput;
    enrollments?: Prisma.StudentEnrollmentCreateNestedManyWithoutStudentInput;
};
export type StudentUncheckedCreateWithoutParentLinksInput = {
    id?: string;
    schoolId: string;
    admissionNoEncrypted: string;
    admissionNoHash: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted?: string | null;
    status?: $Enums.StudentStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedCreateNestedManyWithoutStudentInput;
};
export type StudentCreateOrConnectWithoutParentLinksInput = {
    where: Prisma.StudentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentCreateWithoutParentLinksInput, Prisma.StudentUncheckedCreateWithoutParentLinksInput>;
};
export type StudentUpsertWithoutParentLinksInput = {
    update: Prisma.XOR<Prisma.StudentUpdateWithoutParentLinksInput, Prisma.StudentUncheckedUpdateWithoutParentLinksInput>;
    create: Prisma.XOR<Prisma.StudentCreateWithoutParentLinksInput, Prisma.StudentUncheckedCreateWithoutParentLinksInput>;
    where?: Prisma.StudentWhereInput;
};
export type StudentUpdateToOneWithWhereWithoutParentLinksInput = {
    where?: Prisma.StudentWhereInput;
    data: Prisma.XOR<Prisma.StudentUpdateWithoutParentLinksInput, Prisma.StudentUncheckedUpdateWithoutParentLinksInput>;
};
export type StudentUpdateWithoutParentLinksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoHash?: Prisma.StringFieldUpdateOperationsInput | string;
    firstNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    lastNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirthEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStudentStatusFieldUpdateOperationsInput | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    school?: Prisma.SchoolUpdateOneRequiredWithoutStudentsNestedInput;
    enrollments?: Prisma.StudentEnrollmentUpdateManyWithoutStudentNestedInput;
};
export type StudentUncheckedUpdateWithoutParentLinksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    schoolId?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoHash?: Prisma.StringFieldUpdateOperationsInput | string;
    firstNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    lastNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirthEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStudentStatusFieldUpdateOperationsInput | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutStudentNestedInput;
};
export type StudentCreateManySchoolInput = {
    id?: string;
    admissionNoEncrypted: string;
    admissionNoHash: string;
    firstNameEncrypted: string;
    lastNameEncrypted: string;
    dateOfBirthEncrypted?: string | null;
    status?: $Enums.StudentStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StudentUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoHash?: Prisma.StringFieldUpdateOperationsInput | string;
    firstNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    lastNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirthEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStudentStatusFieldUpdateOperationsInput | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    enrollments?: Prisma.StudentEnrollmentUpdateManyWithoutStudentNestedInput;
    parentLinks?: Prisma.ParentStudentUpdateManyWithoutStudentNestedInput;
};
export type StudentUncheckedUpdateWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoHash?: Prisma.StringFieldUpdateOperationsInput | string;
    firstNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    lastNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirthEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStudentStatusFieldUpdateOperationsInput | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    enrollments?: Prisma.StudentEnrollmentUncheckedUpdateManyWithoutStudentNestedInput;
    parentLinks?: Prisma.ParentStudentUncheckedUpdateManyWithoutStudentNestedInput;
};
export type StudentUncheckedUpdateManyWithoutSchoolInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    admissionNoHash?: Prisma.StringFieldUpdateOperationsInput | string;
    firstNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    lastNameEncrypted?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirthEncrypted?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumStudentStatusFieldUpdateOperationsInput | $Enums.StudentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StudentCountOutputType = {
    enrollments: number;
    parentLinks: number;
};
export type StudentCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    enrollments?: boolean | StudentCountOutputTypeCountEnrollmentsArgs;
    parentLinks?: boolean | StudentCountOutputTypeCountParentLinksArgs;
};
export type StudentCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentCountOutputTypeSelect<ExtArgs> | null;
};
export type StudentCountOutputTypeCountEnrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentEnrollmentWhereInput;
};
export type StudentCountOutputTypeCountParentLinksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ParentStudentWhereInput;
};
export type StudentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    admissionNoEncrypted?: boolean;
    admissionNoHash?: boolean;
    firstNameEncrypted?: boolean;
    lastNameEncrypted?: boolean;
    dateOfBirthEncrypted?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    enrollments?: boolean | Prisma.Student$enrollmentsArgs<ExtArgs>;
    parentLinks?: boolean | Prisma.Student$parentLinksArgs<ExtArgs>;
    _count?: boolean | Prisma.StudentCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["student"]>;
export type StudentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    admissionNoEncrypted?: boolean;
    admissionNoHash?: boolean;
    firstNameEncrypted?: boolean;
    lastNameEncrypted?: boolean;
    dateOfBirthEncrypted?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["student"]>;
export type StudentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    schoolId?: boolean;
    admissionNoEncrypted?: boolean;
    admissionNoHash?: boolean;
    firstNameEncrypted?: boolean;
    lastNameEncrypted?: boolean;
    dateOfBirthEncrypted?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["student"]>;
export type StudentSelectScalar = {
    id?: boolean;
    schoolId?: boolean;
    admissionNoEncrypted?: boolean;
    admissionNoHash?: boolean;
    firstNameEncrypted?: boolean;
    lastNameEncrypted?: boolean;
    dateOfBirthEncrypted?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type StudentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "schoolId" | "admissionNoEncrypted" | "admissionNoHash" | "firstNameEncrypted" | "lastNameEncrypted" | "dateOfBirthEncrypted" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["student"]>;
export type StudentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
    enrollments?: boolean | Prisma.Student$enrollmentsArgs<ExtArgs>;
    parentLinks?: boolean | Prisma.Student$parentLinksArgs<ExtArgs>;
    _count?: boolean | Prisma.StudentCountOutputTypeDefaultArgs<ExtArgs>;
};
export type StudentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
};
export type StudentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    school?: boolean | Prisma.SchoolDefaultArgs<ExtArgs>;
};
export type $StudentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Student";
    objects: {
        school: Prisma.$SchoolPayload<ExtArgs>;
        enrollments: Prisma.$StudentEnrollmentPayload<ExtArgs>[];
        parentLinks: Prisma.$ParentStudentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        schoolId: string;
        admissionNoEncrypted: string;
        admissionNoHash: string;
        firstNameEncrypted: string;
        lastNameEncrypted: string;
        dateOfBirthEncrypted: string | null;
        status: $Enums.StudentStatus;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["student"]>;
    composites: {};
};
export type StudentGetPayload<S extends boolean | null | undefined | StudentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StudentPayload, S>;
export type StudentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StudentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StudentCountAggregateInputType | true;
};
export interface StudentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Student'];
        meta: {
            name: 'Student';
        };
    };
    findUnique<T extends StudentFindUniqueArgs>(args: Prisma.SelectSubset<T, StudentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StudentClient<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends StudentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StudentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StudentClient<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends StudentFindFirstArgs>(args?: Prisma.SelectSubset<T, StudentFindFirstArgs<ExtArgs>>): Prisma.Prisma__StudentClient<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends StudentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StudentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StudentClient<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends StudentFindManyArgs>(args?: Prisma.SelectSubset<T, StudentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends StudentCreateArgs>(args: Prisma.SelectSubset<T, StudentCreateArgs<ExtArgs>>): Prisma.Prisma__StudentClient<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends StudentCreateManyArgs>(args?: Prisma.SelectSubset<T, StudentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends StudentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, StudentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends StudentDeleteArgs>(args: Prisma.SelectSubset<T, StudentDeleteArgs<ExtArgs>>): Prisma.Prisma__StudentClient<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends StudentUpdateArgs>(args: Prisma.SelectSubset<T, StudentUpdateArgs<ExtArgs>>): Prisma.Prisma__StudentClient<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends StudentDeleteManyArgs>(args?: Prisma.SelectSubset<T, StudentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends StudentUpdateManyArgs>(args: Prisma.SelectSubset<T, StudentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends StudentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, StudentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends StudentUpsertArgs>(args: Prisma.SelectSubset<T, StudentUpsertArgs<ExtArgs>>): Prisma.Prisma__StudentClient<runtime.Types.Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends StudentCountArgs>(args?: Prisma.Subset<T, StudentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StudentCountAggregateOutputType> : number>;
    aggregate<T extends StudentAggregateArgs>(args: Prisma.Subset<T, StudentAggregateArgs>): Prisma.PrismaPromise<GetStudentAggregateType<T>>;
    groupBy<T extends StudentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StudentGroupByArgs['orderBy'];
    } : {
        orderBy?: StudentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StudentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: StudentFieldRefs;
}
export interface Prisma__StudentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    school<T extends Prisma.SchoolDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SchoolDefaultArgs<ExtArgs>>): Prisma.Prisma__SchoolClient<runtime.Types.Result.GetResult<Prisma.$SchoolPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    enrollments<T extends Prisma.Student$enrollmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Student$enrollmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentEnrollmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    parentLinks<T extends Prisma.Student$parentLinksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Student$parentLinksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ParentStudentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface StudentFieldRefs {
    readonly id: Prisma.FieldRef<"Student", 'String'>;
    readonly schoolId: Prisma.FieldRef<"Student", 'String'>;
    readonly admissionNoEncrypted: Prisma.FieldRef<"Student", 'String'>;
    readonly admissionNoHash: Prisma.FieldRef<"Student", 'String'>;
    readonly firstNameEncrypted: Prisma.FieldRef<"Student", 'String'>;
    readonly lastNameEncrypted: Prisma.FieldRef<"Student", 'String'>;
    readonly dateOfBirthEncrypted: Prisma.FieldRef<"Student", 'String'>;
    readonly status: Prisma.FieldRef<"Student", 'StudentStatus'>;
    readonly createdAt: Prisma.FieldRef<"Student", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Student", 'DateTime'>;
}
export type StudentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelect<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    include?: Prisma.StudentInclude<ExtArgs> | null;
    where: Prisma.StudentWhereUniqueInput;
};
export type StudentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelect<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    include?: Prisma.StudentInclude<ExtArgs> | null;
    where: Prisma.StudentWhereUniqueInput;
};
export type StudentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelect<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    include?: Prisma.StudentInclude<ExtArgs> | null;
    where?: Prisma.StudentWhereInput;
    orderBy?: Prisma.StudentOrderByWithRelationInput | Prisma.StudentOrderByWithRelationInput[];
    cursor?: Prisma.StudentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StudentScalarFieldEnum | Prisma.StudentScalarFieldEnum[];
};
export type StudentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelect<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    include?: Prisma.StudentInclude<ExtArgs> | null;
    where?: Prisma.StudentWhereInput;
    orderBy?: Prisma.StudentOrderByWithRelationInput | Prisma.StudentOrderByWithRelationInput[];
    cursor?: Prisma.StudentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StudentScalarFieldEnum | Prisma.StudentScalarFieldEnum[];
};
export type StudentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelect<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    include?: Prisma.StudentInclude<ExtArgs> | null;
    where?: Prisma.StudentWhereInput;
    orderBy?: Prisma.StudentOrderByWithRelationInput | Prisma.StudentOrderByWithRelationInput[];
    cursor?: Prisma.StudentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StudentScalarFieldEnum | Prisma.StudentScalarFieldEnum[];
};
export type StudentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelect<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    include?: Prisma.StudentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StudentCreateInput, Prisma.StudentUncheckedCreateInput>;
};
export type StudentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.StudentCreateManyInput | Prisma.StudentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type StudentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    data: Prisma.StudentCreateManyInput | Prisma.StudentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.StudentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type StudentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelect<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    include?: Prisma.StudentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StudentUpdateInput, Prisma.StudentUncheckedUpdateInput>;
    where: Prisma.StudentWhereUniqueInput;
};
export type StudentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.StudentUpdateManyMutationInput, Prisma.StudentUncheckedUpdateManyInput>;
    where?: Prisma.StudentWhereInput;
    limit?: number;
};
export type StudentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StudentUpdateManyMutationInput, Prisma.StudentUncheckedUpdateManyInput>;
    where?: Prisma.StudentWhereInput;
    limit?: number;
    include?: Prisma.StudentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type StudentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelect<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    include?: Prisma.StudentInclude<ExtArgs> | null;
    where: Prisma.StudentWhereUniqueInput;
    create: Prisma.XOR<Prisma.StudentCreateInput, Prisma.StudentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.StudentUpdateInput, Prisma.StudentUncheckedUpdateInput>;
};
export type StudentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelect<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    include?: Prisma.StudentInclude<ExtArgs> | null;
    where: Prisma.StudentWhereUniqueInput;
};
export type StudentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentWhereInput;
    limit?: number;
};
export type Student$enrollmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Student$parentLinksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type StudentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StudentSelect<ExtArgs> | null;
    omit?: Prisma.StudentOmit<ExtArgs> | null;
    include?: Prisma.StudentInclude<ExtArgs> | null;
};
