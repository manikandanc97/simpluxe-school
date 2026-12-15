-- Phase 1C: Hardened least-privilege runtime role, verified identity/role helpers, and role-level RLS

-- 1. Lock down private `app` and `private` schemas from Supabase Data API roles (backend-only access)
REVOKE ALL ON SCHEMA "app" FROM PUBLIC;
REVOKE ALL ON ALL TABLES IN SCHEMA "app" FROM PUBLIC;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA "app" FROM PUBLIC;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA "app" FROM PUBLIC;

REVOKE ALL ON SCHEMA "private" FROM PUBLIC;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA "private" FROM PUBLIC;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    REVOKE ALL ON SCHEMA "app" FROM "anon";
    REVOKE ALL ON ALL TABLES IN SCHEMA "app" FROM "anon";
    REVOKE ALL ON SCHEMA "private" FROM "anon";
  END IF;
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    REVOKE ALL ON SCHEMA "app" FROM "authenticated";
    REVOKE ALL ON ALL TABLES IN SCHEMA "app" FROM "authenticated";
    REVOKE ALL ON SCHEMA "private" FROM "authenticated";
  END IF;
END
$$;

-- 2. Create restricted runtime role with NOBYPASSRLS (credentials provisioned separately outside migrations)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'app_backend') THEN
    CREATE ROLE "app_backend" WITH
      NOLOGIN
      NOSUPERUSER
      NOCREATEDB
      NOCREATEROLE
      NOINHERIT
      NOBYPASSRLS;
  END IF;
END
$$;

GRANT USAGE ON SCHEMA "app" TO "app_backend";
GRANT USAGE ON SCHEMA "private" TO "app_backend";
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA "app" TO "app_backend";
-- Audit logs are append-only for the runtime backend role
REVOKE UPDATE, DELETE ON "app"."audit_logs" FROM "app_backend";

-- 3. Non-recursive SECURITY DEFINER helpers in `private` schema
-- Never trust session GUCs alone: every role/super-admin check verifies active DB records.

CREATE OR REPLACE FUNCTION "private"."current_user_id"()
RETURNS uuid
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT nullif(current_setting('app.current_user_id', true), '')::uuid;
$$;

CREATE OR REPLACE FUNCTION "private"."current_school_id"()
RETURNS uuid
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT nullif(current_setting('app.current_school_id', true), '')::uuid;
$$;

CREATE OR REPLACE FUNCTION "private"."is_verified_super_admin"()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT COALESCE(
    (
      SELECT u."is_platform_super_admin" AND u."status" = 'ACTIVE'::"app"."user_status"
      FROM "app"."users" u
      WHERE u."id" = nullif(current_setting('app.current_user_id', true), '')::uuid
    ),
    false
  )
  AND nullif(current_setting('app.is_super_admin', true), '') = 'true';
$$;

CREATE OR REPLACE FUNCTION "private"."has_school_role"(p_school_id uuid, p_role "app"."membership_role")
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT p_school_id IS NOT NULL
    AND p_school_id = nullif(current_setting('app.current_school_id', true), '')::uuid
    AND EXISTS (
      SELECT 1
      FROM "app"."school_memberships" m
      JOIN "app"."users" u ON u."id" = m."user_id"
      JOIN "app"."schools" s ON s."id" = m."school_id"
      WHERE m."school_id" = p_school_id
        AND m."user_id" = nullif(current_setting('app.current_user_id', true), '')::uuid
        AND m."role" = p_role
        AND m."status" = 'ACTIVE'::"app"."membership_status"
        AND u."status" = 'ACTIVE'::"app"."user_status"
        AND s."status" = 'ACTIVE'::"app"."school_status"
    );
$$;

CREATE OR REPLACE FUNCTION "private"."is_active_school_member"(p_school_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT p_school_id IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM "app"."school_memberships" m
      JOIN "app"."users" u ON u."id" = m."user_id"
      JOIN "app"."schools" s ON s."id" = m."school_id"
      WHERE m."school_id" = p_school_id
        AND m."user_id" = nullif(current_setting('app.current_user_id', true), '')::uuid
        AND m."status" = 'ACTIVE'::"app"."membership_status"
        AND u."status" = 'ACTIVE'::"app"."user_status"
        AND s."status" = 'ACTIVE'::"app"."school_status"
    );
$$;

CREATE OR REPLACE FUNCTION "private"."is_teacher_for_section"(p_school_id uuid, p_section_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT "private"."has_school_role"(p_school_id, 'TEACHER'::"app"."membership_role")
    AND EXISTS (
      SELECT 1
      FROM "app"."teacher_section_assignments" t
      JOIN "app"."school_memberships" m
        ON m."school_id" = t."school_id"
       AND m."id" = t."teacher_membership_id"
      WHERE t."school_id" = p_school_id
        AND t."section_id" = p_section_id
        AND m."user_id" = nullif(current_setting('app.current_user_id', true), '')::uuid
        AND m."role" = 'TEACHER'::"app"."membership_role"
        AND m."status" = 'ACTIVE'::"app"."membership_status"
    );
$$;

CREATE OR REPLACE FUNCTION "private"."is_teacher_for_student"(p_school_id uuid, p_student_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT "private"."has_school_role"(p_school_id, 'TEACHER'::"app"."membership_role")
    AND EXISTS (
      SELECT 1
      FROM "app"."student_enrollments" se
      JOIN "app"."teacher_section_assignments" t
        ON t."school_id" = se."school_id"
       AND t."section_id" = se."section_id"
      JOIN "app"."school_memberships" m
        ON m."school_id" = t."school_id"
       AND m."id" = t."teacher_membership_id"
      WHERE se."school_id" = p_school_id
        AND se."student_id" = p_student_id
        AND se."status" = 'ACTIVE'::"app"."enrollment_status"
        AND m."user_id" = nullif(current_setting('app.current_user_id', true), '')::uuid
        AND m."role" = 'TEACHER'::"app"."membership_role"
        AND m."status" = 'ACTIVE'::"app"."membership_status"
    );
$$;

CREATE OR REPLACE FUNCTION "private"."is_parent_for_student"(p_school_id uuid, p_student_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT "private"."has_school_role"(p_school_id, 'PARENT'::"app"."membership_role")
    AND EXISTS (
      SELECT 1
      FROM "app"."parent_students" ps
      JOIN "app"."school_memberships" m
        ON m."school_id" = ps."school_id"
       AND m."id" = ps."parent_membership_id"
      WHERE ps."school_id" = p_school_id
        AND ps."student_id" = p_student_id
        AND m."user_id" = nullif(current_setting('app.current_user_id', true), '')::uuid
        AND m."role" = 'PARENT'::"app"."membership_role"
        AND m."status" = 'ACTIVE'::"app"."membership_status"
    );
$$;

CREATE OR REPLACE FUNCTION "private"."is_parent_for_section"(p_school_id uuid, p_section_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT "private"."has_school_role"(p_school_id, 'PARENT'::"app"."membership_role")
    AND EXISTS (
      SELECT 1
      FROM "app"."student_enrollments" se
      JOIN "app"."parent_students" ps
        ON ps."school_id" = se."school_id"
       AND ps."student_id" = se."student_id"
      JOIN "app"."school_memberships" m
        ON m."school_id" = ps."school_id"
       AND m."id" = ps."parent_membership_id"
      WHERE se."school_id" = p_school_id
        AND se."section_id" = p_section_id
        AND m."user_id" = nullif(current_setting('app.current_user_id', true), '')::uuid
        AND m."role" = 'PARENT'::"app"."membership_role"
        AND m."status" = 'ACTIVE'::"app"."membership_status"
    );
$$;

-- Restrict helper execution strictly to app_backend
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA "private" FROM PUBLIC;
GRANT EXECUTE ON FUNCTION "private"."current_user_id"() TO "app_backend";
GRANT EXECUTE ON FUNCTION "private"."current_school_id"() TO "app_backend";
GRANT EXECUTE ON FUNCTION "private"."is_verified_super_admin"() TO "app_backend";
GRANT EXECUTE ON FUNCTION "private"."has_school_role"(uuid, "app"."membership_role") TO "app_backend";
GRANT EXECUTE ON FUNCTION "private"."is_active_school_member"(uuid) TO "app_backend";
GRANT EXECUTE ON FUNCTION "private"."is_teacher_for_section"(uuid, uuid) TO "app_backend";
GRANT EXECUTE ON FUNCTION "private"."is_teacher_for_student"(uuid, uuid) TO "app_backend";
GRANT EXECUTE ON FUNCTION "private"."is_parent_for_student"(uuid, uuid) TO "app_backend";
GRANT EXECUTE ON FUNCTION "private"."is_parent_for_section"(uuid, uuid) TO "app_backend";

-- Prevent non-super-admins from escalating users.is_platform_super_admin or users.status
CREATE OR REPLACE FUNCTION "private"."protect_user_privileged_columns"()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  IF NOT "private"."is_verified_super_admin"() THEN
    IF NEW."id" IS DISTINCT FROM OLD."id"
       OR NEW."is_platform_super_admin" IS DISTINCT FROM OLD."is_platform_super_admin"
       OR NEW."status" IS DISTINCT FROM OLD."status" THEN
      RAISE EXCEPTION 'Unauthorized modification of privileged user columns'
        USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER "trg_protect_user_privileged_columns"
  BEFORE UPDATE ON "app"."users"
  FOR EACH ROW
  EXECUTE FUNCTION "private"."protect_user_privileged_columns"();

-- 4. Enable and FORCE Row-Level Security on every table in `app`
ALTER TABLE "app"."schools" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "app"."schools" FORCE ROW LEVEL SECURITY;

ALTER TABLE "app"."users" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "app"."users" FORCE ROW LEVEL SECURITY;

ALTER TABLE "app"."school_memberships" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "app"."school_memberships" FORCE ROW LEVEL SECURITY;

ALTER TABLE "app"."academic_years" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "app"."academic_years" FORCE ROW LEVEL SECURITY;

ALTER TABLE "app"."classes" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "app"."classes" FORCE ROW LEVEL SECURITY;

ALTER TABLE "app"."sections" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "app"."sections" FORCE ROW LEVEL SECURITY;

ALTER TABLE "app"."students" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "app"."students" FORCE ROW LEVEL SECURITY;

ALTER TABLE "app"."student_enrollments" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "app"."student_enrollments" FORCE ROW LEVEL SECURITY;

ALTER TABLE "app"."parent_students" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "app"."parent_students" FORCE ROW LEVEL SECURITY;

ALTER TABLE "app"."teacher_section_assignments" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "app"."teacher_section_assignments" FORCE ROW LEVEL SECURITY;

ALTER TABLE "app"."audit_logs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "app"."audit_logs" FORCE ROW LEVEL SECURITY;

-- 5. Role-level RLS policies for `app_backend`

-- schools: readable by verified super admin or active members of that school; writable only by verified super admin
CREATE POLICY "schools_select_policy" ON "app"."schools"
  FOR SELECT TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."is_active_school_member"("id"))
  );

CREATE POLICY "schools_insert_super_admin" ON "app"."schools"
  FOR INSERT TO "app_backend"
  WITH CHECK ((SELECT "private"."is_verified_super_admin"()));

CREATE POLICY "schools_update_super_admin" ON "app"."schools"
  FOR UPDATE TO "app_backend"
  USING ((SELECT "private"."is_verified_super_admin"()))
  WITH CHECK ((SELECT "private"."is_verified_super_admin"()));

CREATE POLICY "schools_delete_super_admin" ON "app"."schools"
  FOR DELETE TO "app_backend"
  USING ((SELECT "private"."is_verified_super_admin"()));

-- users: pre-tenant own-profile lookup & update (protected by trigger); super admin full access
CREATE POLICY "users_select_policy" ON "app"."users"
  FOR SELECT TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR "id" = (SELECT "private"."current_user_id"())
  );

CREATE POLICY "users_insert_policy" ON "app"."users"
  FOR INSERT TO "app_backend"
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR (
      "id" = (SELECT "private"."current_user_id"())
      AND "is_platform_super_admin" = false
      AND "status" = 'ACTIVE'::"app"."user_status"
    )
  );

CREATE POLICY "users_update_policy" ON "app"."users"
  FOR UPDATE TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR "id" = (SELECT "private"."current_user_id"())
  )
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR "id" = (SELECT "private"."current_user_id"())
  );

-- school_memberships: own memberships readable pre-tenant; School Admin manages within school; Super Admin manages all
CREATE POLICY "school_memberships_select_policy" ON "app"."school_memberships"
  FOR SELECT TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR "user_id" = (SELECT "private"."current_user_id"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  );

CREATE POLICY "school_memberships_insert_policy" ON "app"."school_memberships"
  FOR INSERT TO "app_backend"
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  );

CREATE POLICY "school_memberships_update_policy" ON "app"."school_memberships"
  FOR UPDATE TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  )
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  );

CREATE POLICY "school_memberships_delete_policy" ON "app"."school_memberships"
  FOR DELETE TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  );

-- academic_years: readable by active members in current school; writable by School Admin / Super Admin
CREATE POLICY "academic_years_select_policy" ON "app"."academic_years"
  FOR SELECT TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (
      "school_id" = (SELECT "private"."current_school_id"())
      AND (SELECT "private"."is_active_school_member"("school_id"))
    )
  );

CREATE POLICY "academic_years_write_policy" ON "app"."academic_years"
  FOR ALL TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  )
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  );

-- classes: readable by active members in current school; writable by School Admin / Super Admin
CREATE POLICY "classes_select_policy" ON "app"."classes"
  FOR SELECT TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (
      "school_id" = (SELECT "private"."current_school_id"())
      AND (SELECT "private"."is_active_school_member"("school_id"))
    )
  );

CREATE POLICY "classes_write_policy" ON "app"."classes"
  FOR ALL TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  )
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  );

-- sections: School Admin (all in school), Teacher (assigned sections only), Parent (sections of linked children)
CREATE POLICY "sections_select_policy" ON "app"."sections"
  FOR SELECT TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
    OR (SELECT "private"."is_teacher_for_section"("school_id", "id"))
    OR (SELECT "private"."is_parent_for_section"("school_id", "id"))
  );

CREATE POLICY "sections_write_policy" ON "app"."sections"
  FOR ALL TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  )
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  );

-- teacher_section_assignments: School Admin (all in school), Teacher (own assignments only); writable by School Admin
CREATE POLICY "teacher_assignments_select_policy" ON "app"."teacher_section_assignments"
  FOR SELECT TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
    OR (SELECT "private"."is_teacher_for_section"("school_id", "section_id"))
  );

CREATE POLICY "teacher_assignments_write_policy" ON "app"."teacher_section_assignments"
  FOR ALL TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  )
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  );

-- students: School Admin (all in school), Teacher (students in assigned sections), Parent (linked children only)
CREATE POLICY "students_select_policy" ON "app"."students"
  FOR SELECT TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
    OR (SELECT "private"."is_teacher_for_student"("school_id", "id"))
    OR (SELECT "private"."is_parent_for_student"("school_id", "id"))
  );

CREATE POLICY "students_write_policy" ON "app"."students"
  FOR ALL TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  )
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  );

-- student_enrollments: School Admin (all in school), Teacher (assigned sections), Parent (linked children)
CREATE POLICY "student_enrollments_select_policy" ON "app"."student_enrollments"
  FOR SELECT TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
    OR (SELECT "private"."is_teacher_for_section"("school_id", "section_id"))
    OR (SELECT "private"."is_parent_for_student"("school_id", "student_id"))
  );

CREATE POLICY "student_enrollments_write_policy" ON "app"."student_enrollments"
  FOR ALL TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  )
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  );

-- parent_students: School Admin (all in school), Parent (own linked children only); writable by School Admin
CREATE POLICY "parent_students_select_policy" ON "app"."parent_students"
  FOR SELECT TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
    OR (SELECT "private"."is_parent_for_student"("school_id", "student_id"))
  );

CREATE POLICY "parent_students_write_policy" ON "app"."parent_students"
  FOR ALL TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  )
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
  );

-- audit_logs: append-only; readable by School Admin (for their school) or Super Admin
CREATE POLICY "audit_logs_select_policy" ON "app"."audit_logs"
  FOR SELECT TO "app_backend"
  USING (
    (SELECT "private"."is_verified_super_admin"())
    OR (
      "school_id" IS NOT NULL
      AND (SELECT "private"."has_school_role"("school_id", 'SCHOOL_ADMIN'::"app"."membership_role"))
    )
  );

CREATE POLICY "audit_logs_insert_policy" ON "app"."audit_logs"
  FOR INSERT TO "app_backend"
  WITH CHECK (
    (SELECT "private"."is_verified_super_admin"())
    OR (
      (SELECT "private"."current_user_id"()) IS NOT NULL
      AND (
        "school_id" IS NULL
        OR (SELECT "private"."is_active_school_member"("school_id"))
      )
    )
  );
