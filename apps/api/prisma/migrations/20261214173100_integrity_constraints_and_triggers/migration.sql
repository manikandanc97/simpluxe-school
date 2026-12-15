-- Phase 1B: Database-level integrity constraints, partial unique indexes, and role triggers

CREATE SCHEMA IF NOT EXISTS "private";
REVOKE ALL ON SCHEMA "private" FROM PUBLIC, anon, authenticated;

-- 1. At most one current academic year per school
CREATE UNIQUE INDEX "uq_academic_years_current_per_school"
  ON "app"."academic_years" ("school_id")
  WHERE "is_current" = true;

-- 2. At most one ACTIVE enrollment per student per academic year (allows section transfers while preserving history)
CREATE UNIQUE INDEX "uq_student_active_enrollment_per_year"
  ON "app"."student_enrollments" ("school_id", "student_id", "academic_year_id")
  WHERE "status" = 'ACTIVE';

-- 3. Prevent duplicate teacher assignments even when subject_name is NULL (homeroom/general assignment)
CREATE UNIQUE INDEX "uq_teacher_section_assignment_nulls_not_distinct"
  ON "app"."teacher_section_assignments" ("school_id", "teacher_membership_id", "section_id", "subject_name")
  NULLS NOT DISTINCT;

-- 4. Domain sanity checks
ALTER TABLE "app"."academic_years"
  ADD CONSTRAINT "chk_academic_years_date_range"
  CHECK ("end_date" > "start_date");

ALTER TABLE "app"."sections"
  ADD CONSTRAINT "chk_sections_capacity_positive"
  CHECK ("capacity" IS NULL OR "capacity" > 0);

ALTER TABLE "app"."student_enrollments"
  ADD CONSTRAINT "chk_student_enrollments_effective_range"
  CHECK ("effective_to" IS NULL OR "effective_to" >= "effective_from");

ALTER TABLE "app"."student_enrollments"
  ADD CONSTRAINT "chk_student_enrollments_no_self_prev"
  CHECK ("previous_enrollment_id" IS NULL OR "previous_enrollment_id" <> "id");

-- 5. Enforce valid membership roles for teacher_section_assignments and parent_students
CREATE OR REPLACE FUNCTION "private"."enforce_teacher_membership_role"()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM "app"."school_memberships" m
    WHERE m."id" = NEW."teacher_membership_id"
      AND m."school_id" = NEW."school_id"
      AND m."role" = 'TEACHER'::"app"."membership_role"
  ) THEN
    RAISE EXCEPTION 'teacher_membership_id % must belong to school % with role TEACHER',
      NEW."teacher_membership_id", NEW."school_id"
      USING ERRCODE = '23514';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER "trg_enforce_teacher_membership_role"
  BEFORE INSERT OR UPDATE OF "school_id", "teacher_membership_id"
  ON "app"."teacher_section_assignments"
  FOR EACH ROW
  EXECUTE FUNCTION "private"."enforce_teacher_membership_role"();

CREATE OR REPLACE FUNCTION "private"."enforce_parent_membership_role"()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM "app"."school_memberships" m
    WHERE m."id" = NEW."parent_membership_id"
      AND m."school_id" = NEW."school_id"
      AND m."role" = 'PARENT'::"app"."membership_role"
  ) THEN
    RAISE EXCEPTION 'parent_membership_id % must belong to school % with role PARENT',
      NEW."parent_membership_id", NEW."school_id"
      USING ERRCODE = '23514';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER "trg_enforce_parent_membership_role"
  BEFORE INSERT OR UPDATE OF "school_id", "parent_membership_id"
  ON "app"."parent_students"
  FOR EACH ROW
  EXECUTE FUNCTION "private"."enforce_parent_membership_role"();

CREATE OR REPLACE FUNCTION "private"."prevent_membership_role_change_if_assigned"()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF (OLD."role" IS DISTINCT FROM NEW."role") OR (OLD."school_id" IS DISTINCT FROM NEW."school_id") THEN
    IF OLD."role" = 'TEACHER'::"app"."membership_role" AND EXISTS (
      SELECT 1 FROM "app"."teacher_section_assignments" t
      WHERE t."school_id" = OLD."school_id" AND t."teacher_membership_id" = OLD."id"
    ) THEN
      RAISE EXCEPTION 'Cannot change role/school of membership % while teacher section assignments exist', OLD."id"
        USING ERRCODE = '23503';
    END IF;

    IF OLD."role" = 'PARENT'::"app"."membership_role" AND EXISTS (
      SELECT 1 FROM "app"."parent_students" p
      WHERE p."school_id" = OLD."school_id" AND p."parent_membership_id" = OLD."id"
    ) THEN
      RAISE EXCEPTION 'Cannot change role/school of membership % while parent student links exist', OLD."id"
        USING ERRCODE = '23503';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER "trg_prevent_membership_role_change_if_assigned"
  BEFORE UPDATE OF "role", "school_id"
  ON "app"."school_memberships"
  FOR EACH ROW
  EXECUTE FUNCTION "private"."prevent_membership_role_change_if_assigned"();

-- 6. Link app.users.id to Supabase auth.users(id) when running on Supabase (prevents orphaned IDs & accidental cascade deletes)
DO $$
BEGIN
  IF to_regclass('auth.users') IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'users_auth_user_fkey'
  ) THEN
    ALTER TABLE "app"."users"
      ADD CONSTRAINT "users_auth_user_fkey"
      FOREIGN KEY ("id") REFERENCES "auth"."users"("id") ON DELETE RESTRICT;
  END IF;
END
$$;
