-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "app";

-- CreateEnum
CREATE TYPE "app"."school_status" AS ENUM ('ACTIVE', 'SUSPENDED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "app"."user_status" AS ENUM ('ACTIVE', 'DISABLED');

-- CreateEnum
CREATE TYPE "app"."membership_role" AS ENUM ('SCHOOL_ADMIN', 'TEACHER', 'PARENT');

-- CreateEnum
CREATE TYPE "app"."membership_status" AS ENUM ('ACTIVE', 'INVITED', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "app"."student_status" AS ENUM ('ACTIVE', 'ALUMNI', 'TRANSFERRED', 'INACTIVE');

-- CreateEnum
CREATE TYPE "app"."enrollment_status" AS ENUM ('ACTIVE', 'PROMOTED', 'RETAINED', 'TRANSFERRED', 'GRADUATED', 'WITHDRAWN');

-- CreateEnum
CREATE TYPE "app"."parent_relationship" AS ENUM ('MOTHER', 'FATHER', 'GUARDIAN');

-- CreateTable
CREATE TABLE "app"."schools" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "timezone" TEXT NOT NULL DEFAULT 'Asia/Kolkata',
    "status" "app"."school_status" NOT NULL DEFAULT 'ACTIVE',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "schools_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app"."users" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "full_name" TEXT NOT NULL,
    "phone" TEXT,
    "is_platform_super_admin" BOOLEAN NOT NULL DEFAULT false,
    "status" "app"."user_status" NOT NULL DEFAULT 'ACTIVE',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app"."school_memberships" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "school_id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "role" "app"."membership_role" NOT NULL,
    "status" "app"."membership_status" NOT NULL DEFAULT 'ACTIVE',
    "invited_by" UUID,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "school_memberships_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app"."academic_years" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "school_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "start_date" DATE NOT NULL,
    "end_date" DATE NOT NULL,
    "is_current" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "academic_years_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app"."classes" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "school_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "classes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app"."sections" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "school_id" UUID NOT NULL,
    "academic_year_id" UUID NOT NULL,
    "class_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "capacity" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "sections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app"."students" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "school_id" UUID NOT NULL,
    "admission_no" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "date_of_birth" DATE,
    "status" "app"."student_status" NOT NULL DEFAULT 'ACTIVE',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "students_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app"."student_enrollments" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "school_id" UUID NOT NULL,
    "student_id" UUID NOT NULL,
    "academic_year_id" UUID NOT NULL,
    "section_id" UUID NOT NULL,
    "roll_number" TEXT,
    "status" "app"."enrollment_status" NOT NULL DEFAULT 'ACTIVE',
    "previous_enrollment_id" UUID,
    "effective_from" DATE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "effective_to" DATE,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "student_enrollments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app"."parent_students" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "school_id" UUID NOT NULL,
    "parent_membership_id" UUID NOT NULL,
    "student_id" UUID NOT NULL,
    "relationship" "app"."parent_relationship" NOT NULL DEFAULT 'GUARDIAN',
    "is_primary" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "parent_students_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app"."teacher_section_assignments" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "school_id" UUID NOT NULL,
    "teacher_membership_id" UUID NOT NULL,
    "section_id" UUID NOT NULL,
    "subject_name" TEXT,
    "is_class_teacher" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "teacher_section_assignments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "app"."audit_logs" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "school_id" UUID,
    "actor_user_id" UUID,
    "action" TEXT NOT NULL,
    "entity_type" TEXT NOT NULL,
    "entity_id" UUID,
    "metadata" JSONB,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "schools_code_key" ON "app"."schools"("code");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "app"."users"("email");

-- CreateIndex
CREATE INDEX "school_memberships_user_id_status_idx" ON "app"."school_memberships"("user_id", "status");

-- CreateIndex
CREATE INDEX "school_memberships_school_id_role_status_idx" ON "app"."school_memberships"("school_id", "role", "status");

-- CreateIndex
CREATE UNIQUE INDEX "school_memberships_school_id_id_key" ON "app"."school_memberships"("school_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "school_memberships_school_id_user_id_role_key" ON "app"."school_memberships"("school_id", "user_id", "role");

-- CreateIndex
CREATE INDEX "academic_years_school_id_is_current_idx" ON "app"."academic_years"("school_id", "is_current");

-- CreateIndex
CREATE UNIQUE INDEX "academic_years_school_id_id_key" ON "app"."academic_years"("school_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "academic_years_school_id_name_key" ON "app"."academic_years"("school_id", "name");

-- CreateIndex
CREATE INDEX "classes_school_id_display_order_idx" ON "app"."classes"("school_id", "display_order");

-- CreateIndex
CREATE UNIQUE INDEX "classes_school_id_id_key" ON "app"."classes"("school_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "classes_school_id_name_key" ON "app"."classes"("school_id", "name");

-- CreateIndex
CREATE INDEX "sections_school_id_academic_year_id_class_id_idx" ON "app"."sections"("school_id", "academic_year_id", "class_id");

-- CreateIndex
CREATE UNIQUE INDEX "sections_school_id_id_key" ON "app"."sections"("school_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "sections_school_id_academic_year_id_id_key" ON "app"."sections"("school_id", "academic_year_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "sections_school_id_academic_year_id_class_id_name_key" ON "app"."sections"("school_id", "academic_year_id", "class_id", "name");

-- CreateIndex
CREATE INDEX "students_school_id_status_idx" ON "app"."students"("school_id", "status");

-- CreateIndex
CREATE UNIQUE INDEX "students_school_id_id_key" ON "app"."students"("school_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "students_school_id_admission_no_key" ON "app"."students"("school_id", "admission_no");

-- CreateIndex
CREATE INDEX "student_enrollments_school_id_academic_year_id_section_id_s_idx" ON "app"."student_enrollments"("school_id", "academic_year_id", "section_id", "status");

-- CreateIndex
CREATE INDEX "student_enrollments_school_id_student_id_academic_year_id_idx" ON "app"."student_enrollments"("school_id", "student_id", "academic_year_id");

-- CreateIndex
CREATE UNIQUE INDEX "student_enrollments_school_id_id_key" ON "app"."student_enrollments"("school_id", "id");

-- CreateIndex
CREATE UNIQUE INDEX "student_enrollments_school_id_student_id_id_key" ON "app"."student_enrollments"("school_id", "student_id", "id");

-- CreateIndex
CREATE INDEX "parent_students_school_id_student_id_idx" ON "app"."parent_students"("school_id", "student_id");

-- CreateIndex
CREATE INDEX "parent_students_school_id_parent_membership_id_idx" ON "app"."parent_students"("school_id", "parent_membership_id");

-- CreateIndex
CREATE UNIQUE INDEX "parent_students_school_id_parent_membership_id_student_id_key" ON "app"."parent_students"("school_id", "parent_membership_id", "student_id");

-- CreateIndex
CREATE INDEX "teacher_section_assignments_school_id_section_id_idx" ON "app"."teacher_section_assignments"("school_id", "section_id");

-- CreateIndex
CREATE INDEX "teacher_section_assignments_school_id_teacher_membership_id_idx" ON "app"."teacher_section_assignments"("school_id", "teacher_membership_id");

-- CreateIndex
CREATE INDEX "audit_logs_school_id_created_at_idx" ON "app"."audit_logs"("school_id", "created_at" DESC);

-- CreateIndex
CREATE INDEX "audit_logs_actor_user_id_created_at_idx" ON "app"."audit_logs"("actor_user_id", "created_at" DESC);

-- CreateIndex
CREATE INDEX "audit_logs_entity_type_entity_id_idx" ON "app"."audit_logs"("entity_type", "entity_id");

-- AddForeignKey
ALTER TABLE "app"."school_memberships" ADD CONSTRAINT "school_memberships_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "app"."schools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."school_memberships" ADD CONSTRAINT "school_memberships_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "app"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."school_memberships" ADD CONSTRAINT "school_memberships_invited_by_fkey" FOREIGN KEY ("invited_by") REFERENCES "app"."users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."academic_years" ADD CONSTRAINT "academic_years_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "app"."schools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."classes" ADD CONSTRAINT "classes_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "app"."schools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."sections" ADD CONSTRAINT "sections_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "app"."schools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."sections" ADD CONSTRAINT "sections_school_id_academic_year_id_fkey" FOREIGN KEY ("school_id", "academic_year_id") REFERENCES "app"."academic_years"("school_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."sections" ADD CONSTRAINT "sections_school_id_class_id_fkey" FOREIGN KEY ("school_id", "class_id") REFERENCES "app"."classes"("school_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."students" ADD CONSTRAINT "students_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "app"."schools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."student_enrollments" ADD CONSTRAINT "student_enrollments_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "app"."schools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."student_enrollments" ADD CONSTRAINT "student_enrollments_school_id_student_id_fkey" FOREIGN KEY ("school_id", "student_id") REFERENCES "app"."students"("school_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."student_enrollments" ADD CONSTRAINT "student_enrollments_school_id_academic_year_id_fkey" FOREIGN KEY ("school_id", "academic_year_id") REFERENCES "app"."academic_years"("school_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."student_enrollments" ADD CONSTRAINT "student_enrollments_school_id_academic_year_id_section_id_fkey" FOREIGN KEY ("school_id", "academic_year_id", "section_id") REFERENCES "app"."sections"("school_id", "academic_year_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."student_enrollments" ADD CONSTRAINT "student_enrollments_school_id_student_id_previous_enrollme_fkey" FOREIGN KEY ("school_id", "student_id", "previous_enrollment_id") REFERENCES "app"."student_enrollments"("school_id", "student_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."parent_students" ADD CONSTRAINT "parent_students_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "app"."schools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."parent_students" ADD CONSTRAINT "parent_students_school_id_parent_membership_id_fkey" FOREIGN KEY ("school_id", "parent_membership_id") REFERENCES "app"."school_memberships"("school_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."parent_students" ADD CONSTRAINT "parent_students_school_id_student_id_fkey" FOREIGN KEY ("school_id", "student_id") REFERENCES "app"."students"("school_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."teacher_section_assignments" ADD CONSTRAINT "teacher_section_assignments_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "app"."schools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."teacher_section_assignments" ADD CONSTRAINT "teacher_section_assignments_school_id_teacher_membership_i_fkey" FOREIGN KEY ("school_id", "teacher_membership_id") REFERENCES "app"."school_memberships"("school_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."teacher_section_assignments" ADD CONSTRAINT "teacher_section_assignments_school_id_section_id_fkey" FOREIGN KEY ("school_id", "section_id") REFERENCES "app"."sections"("school_id", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."audit_logs" ADD CONSTRAINT "audit_logs_school_id_fkey" FOREIGN KEY ("school_id") REFERENCES "app"."schools"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "app"."audit_logs" ADD CONSTRAINT "audit_logs_actor_user_id_fkey" FOREIGN KEY ("actor_user_id") REFERENCES "app"."users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

