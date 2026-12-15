-- Phase 1F: Targeted Database Isolation & Security Test Suite (Non-destructive: BEGIN ... ROLLBACK)
-- Run as privileged migration owner (DIRECT_URL); switches to restricted `app_backend` for all security assertions.

BEGIN;

-- Grant app_backend to the test session role only for the duration of this rolled-back transaction
GRANT "app_backend" TO CURRENT_USER;

DO $$
DECLARE
  v_super_admin_id uuid := '10000000-0000-0000-0000-000000000001';
  v_admin_a_id     uuid := '10000000-0000-0000-0000-000000000002';
  v_teacher_a1_id  uuid := '10000000-0000-0000-0000-000000000003';
  v_parent_a1_id   uuid := '10000000-0000-0000-0000-000000000004';
  v_admin_b_id     uuid := '10000000-0000-0000-0000-000000000005';

  v_school_a_id    uuid := '20000000-0000-0000-0000-000000000001';
  v_school_b_id    uuid := '20000000-0000-0000-0000-000000000002';

  v_mem_admin_a    uuid := '30000000-0000-0000-0000-000000000001';
  v_mem_teacher_a1 uuid := '30000000-0000-0000-0000-000000000002';
  v_mem_parent_a1  uuid := '30000000-0000-0000-0000-000000000003';
  v_mem_admin_b    uuid := '30000000-0000-0000-0000-000000000004';

  v_ay_a_id        uuid := '40000000-0000-0000-0000-000000000001';
  v_ay_b_id        uuid := '40000000-0000-0000-0000-000000000002';
  v_class_a_id     uuid := '50000000-0000-0000-0000-000000000001';
  v_class_b_id     uuid := '50000000-0000-0000-0000-000000000002';
  v_sec_a1_id      uuid := '60000000-0000-0000-0000-000000000001';
  v_sec_a2_id      uuid := '60000000-0000-0000-0000-000000000002';
  v_sec_b1_id      uuid := '60000000-0000-0000-0000-000000000003';

  v_stu_a1_id      uuid := '70000000-0000-0000-0000-000000000001';
  v_stu_a2_id      uuid := '70000000-0000-0000-0000-000000000002';
  v_stu_b1_id      uuid := '70000000-0000-0000-0000-000000000003';

  v_audit_id       uuid := '80000000-0000-0000-0000-000000000001';

  v_count          int;
  v_failed         boolean;
  v_passed         int := 0;
BEGIN
  -- Seed temporary Supabase Auth identities if auth.users exists
  IF to_regclass('auth.users') IS NOT NULL THEN
    INSERT INTO "auth"."users" ("id", "instance_id", "aud", "role", "email", "created_at", "updated_at") VALUES
      (v_super_admin_id, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'super@test.local', now(), now()),
      (v_admin_a_id,     '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'admin.a@test.local', now(), now()),
      (v_teacher_a1_id,  '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'teacher.a1@test.local', now(), now()),
      (v_parent_a1_id,   '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'parent.a1@test.local', now(), now()),
      (v_admin_b_id,     '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'admin.b@test.local', now(), now());
  END IF;

  -- Seed temporary dummy schools, users, memberships, academic structure, and students
  INSERT INTO "app"."schools" ("id", "name_encrypted", "name_hash", "code_encrypted", "code_hash", "city_encrypted", "updated_at") VALUES
    (v_school_a_id, 'enc:v1:test:tag:schoolA', 'rls_hash_school_a_name', 'enc:v1:test:tag:codeA', 'rls_hash_school_a_code', 'enc:v1:test:tag:cityA', now()),
    (v_school_b_id, 'enc:v1:test:tag:schoolB', 'rls_hash_school_b_name', 'enc:v1:test:tag:codeB', 'rls_hash_school_b_code', 'enc:v1:test:tag:cityB', now());

  INSERT INTO "app"."users" ("id", "email_encrypted", "email_hash", "full_name_encrypted", "is_platform_super_admin", "updated_at") VALUES
    (v_super_admin_id, 'enc:v1:test:tag:super', 'rls_hash_super_email', 'enc:v1:test:tag:superName', true, now()),
    (v_admin_a_id,     'enc:v1:test:tag:adminA', 'rls_hash_admin_a_email', 'enc:v1:test:tag:adminAName', false, now()),
    (v_teacher_a1_id,  'enc:v1:test:tag:teacherA1', 'rls_hash_teacher_a1_email', 'enc:v1:test:tag:teacherA1Name', false, now()),
    (v_parent_a1_id,   'enc:v1:test:tag:parentA1', 'rls_hash_parent_a1_email', 'enc:v1:test:tag:parentA1Name', false, now()),
    (v_admin_b_id,     'enc:v1:test:tag:adminB', 'rls_hash_admin_b_email', 'enc:v1:test:tag:adminBName', false, now());

  INSERT INTO "app"."school_memberships" ("id", "school_id", "user_id", "role", "updated_at") VALUES
    (v_mem_admin_a, v_school_a_id, v_admin_a_id, 'SCHOOL_ADMIN', now()),
    (v_mem_teacher_a1, v_school_a_id, v_teacher_a1_id, 'TEACHER', now()),
    (v_mem_parent_a1, v_school_a_id, v_parent_a1_id, 'PARENT', now()),
    (v_mem_admin_b, v_school_b_id, v_admin_b_id, 'SCHOOL_ADMIN', now());

  INSERT INTO "app"."academic_years" ("id", "school_id", "name", "start_date", "end_date", "is_current", "updated_at") VALUES
    (v_ay_a_id, v_school_a_id, '2026-2027', '2026-04-01', '2027-03-31', true, now()),
    (v_ay_b_id, v_school_b_id, '2026-2027', '2026-04-01', '2027-03-31', true, now());

  INSERT INTO "app"."classes" ("id", "school_id", "name", "display_order", "updated_at") VALUES
    (v_class_a_id, v_school_a_id, 'Grade 1', 1, now()),
    (v_class_b_id, v_school_b_id, 'Grade 1', 1, now());

  INSERT INTO "app"."sections" ("id", "school_id", "academic_year_id", "class_id", "name", "updated_at") VALUES
    (v_sec_a1_id, v_school_a_id, v_ay_a_id, v_class_a_id, 'A', now()),
    (v_sec_a2_id, v_school_a_id, v_ay_a_id, v_class_a_id, 'B', now()),
    (v_sec_b1_id, v_school_b_id, v_ay_b_id, v_class_b_id, 'A', now());

  INSERT INTO "app"."students" ("id", "school_id", "admission_no_encrypted", "admission_no_hash", "first_name_encrypted", "last_name_encrypted", "updated_at") VALUES
    (v_stu_a1_id, v_school_a_id, 'enc:v1:test:tag:A001', 'rls_hash_stu_a1', 'enc:v1:test:tag:Child', 'enc:v1:test:tag:A1', now()),
    (v_stu_a2_id, v_school_a_id, 'enc:v1:test:tag:A002', 'rls_hash_stu_a2', 'enc:v1:test:tag:Child', 'enc:v1:test:tag:A2', now()),
    (v_stu_b1_id, v_school_b_id, 'enc:v1:test:tag:B001', 'rls_hash_stu_b1', 'enc:v1:test:tag:Child', 'enc:v1:test:tag:B1', now());

  INSERT INTO "app"."student_enrollments" ("school_id", "student_id", "academic_year_id", "section_id", "updated_at") VALUES
    (v_school_a_id, v_stu_a1_id, v_ay_a_id, v_sec_a1_id, now()),
    (v_school_a_id, v_stu_a2_id, v_ay_a_id, v_sec_a2_id, now()),
    (v_school_b_id, v_stu_b1_id, v_ay_b_id, v_sec_b1_id, now());

  INSERT INTO "app"."teacher_section_assignments" ("school_id", "teacher_membership_id", "section_id", "subject_name", "updated_at") VALUES
    (v_school_a_id, v_mem_teacher_a1, v_sec_a1_id, NULL, now());

  INSERT INTO "app"."parent_students" ("school_id", "parent_membership_id", "student_id", "relationship", "updated_at") VALUES
    (v_school_a_id, v_mem_parent_a1, v_stu_a1_id, 'MOTHER', now());

  -- =========================================================================
  -- Switch to restricted runtime role (NOBYPASSRLS)
  -- =========================================================================
  SET LOCAL ROLE "app_backend";

  -- T1: Missing tenant context denies reads and writes
  PERFORM set_config('app.current_user_id', '', true);
  PERFORM set_config('app.current_school_id', '', true);
  PERFORM set_config('app.is_super_admin', 'false', true);
  SELECT count(*) INTO v_count FROM "app"."students";
  IF v_count <> 0 THEN RAISE EXCEPTION 'T1a FAILED: expected 0 students, got %', v_count; END IF;
  v_failed := false;
  BEGIN
    INSERT INTO "app"."schools" ("name_encrypted", "name_hash", "code_encrypted", "code_hash", "city_encrypted", "updated_at")
    VALUES ('enc:v1:test:tag:x', 'rls_hash_x_name', 'enc:v1:test:tag:x', 'rls_hash_x_code', 'enc:v1:test:tag:x', now());
  EXCEPTION WHEN insufficient_privilege THEN v_failed := true;
  END;
  IF NOT v_failed THEN RAISE EXCEPTION 'T1b FAILED: write allowed without context'; END IF;
  v_passed := v_passed + 1;

  -- T2: School Admin A cannot read or modify School B records
  PERFORM set_config('app.current_user_id', v_admin_a_id::text, true);
  PERFORM set_config('app.current_school_id', v_school_a_id::text, true);
  SELECT count(*) INTO v_count FROM "app"."students" WHERE "school_id" = v_school_b_id;
  IF v_count <> 0 THEN RAISE EXCEPTION 'T2a FAILED: School A Admin saw % School B students', v_count; END IF;
  v_failed := false;
  BEGIN
    INSERT INTO "app"."students" ("school_id", "admission_no_encrypted", "admission_no_hash", "first_name_encrypted", "last_name_encrypted", "updated_at")
    VALUES (v_school_b_id, 'enc:v1:test:tag:B999', 'rls_hash_b999', 'enc:v1:test:tag:Intruder', 'enc:v1:test:tag:B', now());
  EXCEPTION WHEN insufficient_privilege THEN v_failed := true;
  END;
  IF NOT v_failed THEN RAISE EXCEPTION 'T2b FAILED: School A Admin inserted into School B'; END IF;
  v_passed := v_passed + 1;

  -- T3: Teacher A1 accesses ONLY assigned Section A1 & Student A1 (not A2)
  PERFORM set_config('app.current_user_id', v_teacher_a1_id::text, true);
  PERFORM set_config('app.current_school_id', v_school_a_id::text, true);
  SELECT count(*) INTO v_count FROM "app"."students";
  IF v_count <> 1 THEN RAISE EXCEPTION 'T3a FAILED: Teacher A1 expected 1 student, got %', v_count; END IF;
  SELECT count(*) INTO v_count FROM "app"."sections";
  IF v_count <> 1 THEN RAISE EXCEPTION 'T3b FAILED: Teacher A1 expected 1 section, got %', v_count; END IF;
  v_passed := v_passed + 1;

  -- T4: Parent A1 accesses ONLY linked Child A1, its enrollment, and its section
  PERFORM set_config('app.current_user_id', v_parent_a1_id::text, true);
  PERFORM set_config('app.current_school_id', v_school_a_id::text, true);
  SELECT count(*) INTO v_count FROM "app"."students";
  IF v_count <> 1 THEN RAISE EXCEPTION 'T4a FAILED: Parent A1 expected 1 student, got %', v_count; END IF;
  SELECT count(*) INTO v_count FROM "app"."student_enrollments";
  IF v_count <> 1 THEN RAISE EXCEPTION 'T4b FAILED: Parent A1 expected 1 enrollment, got %', v_count; END IF;
  SELECT count(*) INTO v_count FROM "app"."sections";
  IF v_count <> 1 THEN RAISE EXCEPTION 'T4c FAILED: Parent A1 expected 1 section, got %', v_count; END IF;
  v_passed := v_passed + 1;

  -- T5: Unauthorized same-school writes blocked (Teacher/Parent cannot write memberships or students)
  v_failed := false;
  BEGIN
    INSERT INTO "app"."school_memberships" ("school_id", "user_id", "role", "updated_at")
    VALUES (v_school_a_id, v_parent_a1_id, 'SCHOOL_ADMIN', now());
  EXCEPTION WHEN insufficient_privilege THEN v_failed := true;
  END;
  IF NOT v_failed THEN RAISE EXCEPTION 'T5a FAILED: Parent A1 escalated role'; END IF;

  PERFORM set_config('app.current_user_id', v_teacher_a1_id::text, true);
  v_failed := false;
  BEGIN
    INSERT INTO "app"."students" ("school_id", "admission_no_encrypted", "admission_no_hash", "first_name_encrypted", "last_name_encrypted", "updated_at")
    VALUES (v_school_a_id, 'enc:v1:test:tag:A999', 'rls_hash_a999', 'enc:v1:test:tag:Unauth', 'enc:v1:test:tag:Student', now());
  EXCEPTION WHEN insufficient_privilege THEN v_failed := true;
  END;
  IF NOT v_failed THEN RAISE EXCEPTION 'T5b FAILED: Teacher A1 inserted student'; END IF;
  v_passed := v_passed + 1;

  -- T6: Cross-school FK relationships rejected even as Super Admin
  PERFORM set_config('app.current_user_id', v_super_admin_id::text, true);
  PERFORM set_config('app.is_super_admin', 'true', true);
  v_failed := false;
  BEGIN
    INSERT INTO "app"."parent_students" ("school_id", "parent_membership_id", "student_id", "updated_at")
    VALUES (v_school_a_id, v_mem_parent_a1, v_stu_b1_id, now());
  EXCEPTION WHEN foreign_key_violation THEN v_failed := true;
  END;
  IF NOT v_failed THEN RAISE EXCEPTION 'T6 FAILED: Cross-school FK was not rejected'; END IF;
  v_passed := v_passed + 1;

  -- T7: Invalid membership role assignment rejected by trigger (TEACHER in parent_students)
  v_failed := false;
  BEGIN
    INSERT INTO "app"."parent_students" ("school_id", "parent_membership_id", "student_id", "updated_at")
    VALUES (v_school_a_id, v_mem_teacher_a1, v_stu_a1_id, now());
  EXCEPTION WHEN check_violation THEN v_failed := true;
  END;
  IF NOT v_failed THEN RAISE EXCEPTION 'T7 FAILED: TEACHER membership allowed in parent_students'; END IF;
  v_passed := v_passed + 1;

  -- T8: Authorized Super Admin access works across schools
  SELECT count(*) INTO v_count FROM "app"."students";
  IF v_count <> 3 THEN RAISE EXCEPTION 'T8 FAILED: Super Admin expected 3 students, got %', v_count; END IF;
  v_passed := v_passed + 1;

  -- T9: Spoofed app.is_super_admin GUC as non-super-admin user -> denied
  PERFORM set_config('app.current_user_id', v_parent_a1_id::text, true);
  PERFORM set_config('app.current_school_id', v_school_a_id::text, true);
  PERFORM set_config('app.is_super_admin', 'true', true);
  SELECT count(*) INTO v_count FROM "app"."students" WHERE "school_id" = v_school_b_id;
  IF v_count <> 0 THEN RAISE EXCEPTION 'T9 FAILED: Spoofed is_super_admin saw School B'; END IF;
  v_passed := v_passed + 1;

  -- T10: User self-promotion blocked by trigger
  PERFORM set_config('app.is_super_admin', 'false', true);
  v_failed := false;
  BEGIN
    UPDATE "app"."users" SET "is_platform_super_admin" = true WHERE "id" = v_parent_a1_id;
  EXCEPTION WHEN insufficient_privilege THEN v_failed := true;
  END;
  IF NOT v_failed THEN RAISE EXCEPTION 'T10 FAILED: Non-super-admin self-promoted'; END IF;
  v_passed := v_passed + 1;

  -- T11: Audit log INSERT allowed, UPDATE and DELETE blocked for app_backend
  PERFORM set_config('app.current_user_id', v_admin_a_id::text, true);
  PERFORM set_config('app.current_school_id', v_school_a_id::text, true);
  INSERT INTO "app"."audit_logs" ("id", "school_id", "actor_user_id", "action", "entity_type")
  VALUES (v_audit_id, v_school_a_id, v_admin_a_id, 'TEST_ACTION', 'school');

  v_failed := false;
  BEGIN
    UPDATE "app"."audit_logs" SET "action" = 'TAMPERED' WHERE "id" = v_audit_id;
  EXCEPTION WHEN insufficient_privilege THEN v_failed := true;
  END;
  IF NOT v_failed THEN RAISE EXCEPTION 'T11a FAILED: audit_logs UPDATE was allowed'; END IF;

  v_failed := false;
  BEGIN
    DELETE FROM "app"."audit_logs" WHERE "id" = v_audit_id;
  EXCEPTION WHEN insufficient_privilege THEN v_failed := true;
  END;
  IF NOT v_failed THEN RAISE EXCEPTION 'T11b FAILED: audit_logs DELETE was allowed'; END IF;
  v_passed := v_passed + 1;

  -- T12: Suspended membership, disabled user, and suspended school lose access
  RESET ROLE;
  UPDATE "app"."school_memberships" SET "status" = 'SUSPENDED' WHERE "id" = v_mem_admin_a;
  SET LOCAL ROLE "app_backend";
  PERFORM set_config('app.current_user_id', v_admin_a_id::text, true);
  PERFORM set_config('app.current_school_id', v_school_a_id::text, true);
  SELECT count(*) INTO v_count FROM "app"."students";
  IF v_count <> 0 THEN RAISE EXCEPTION 'T12a FAILED: Suspended membership still saw % students', v_count; END IF;

  RESET ROLE;
  PERFORM set_config('app.current_user_id', v_super_admin_id::text, true);
  PERFORM set_config('app.is_super_admin', 'true', true);
  UPDATE "app"."school_memberships" SET "status" = 'ACTIVE' WHERE "id" = v_mem_admin_a;
  UPDATE "app"."users" SET "status" = 'DISABLED' WHERE "id" = v_admin_a_id;
  SET LOCAL ROLE "app_backend";
  PERFORM set_config('app.current_user_id', v_admin_a_id::text, true);
  PERFORM set_config('app.current_school_id', v_school_a_id::text, true);
  PERFORM set_config('app.is_super_admin', 'false', true);
  SELECT count(*) INTO v_count FROM "app"."students";
  IF v_count <> 0 THEN RAISE EXCEPTION 'T12b FAILED: Disabled user still saw % students', v_count; END IF;

  RESET ROLE;
  PERFORM set_config('app.current_user_id', v_super_admin_id::text, true);
  PERFORM set_config('app.is_super_admin', 'true', true);
  UPDATE "app"."users" SET "status" = 'ACTIVE' WHERE "id" = v_admin_a_id;
  UPDATE "app"."schools" SET "status" = 'SUSPENDED' WHERE "id" = v_school_a_id;
  SET LOCAL ROLE "app_backend";
  PERFORM set_config('app.current_user_id', v_admin_a_id::text, true);
  PERFORM set_config('app.current_school_id', v_school_a_id::text, true);
  PERFORM set_config('app.is_super_admin', 'false', true);
  SELECT count(*) INTO v_count FROM "app"."students";
  IF v_count <> 0 THEN RAISE EXCEPTION 'T12c FAILED: Suspended school still saw % students', v_count; END IF;
  v_passed := v_passed + 1;

  RAISE NOTICE 'RLS_ISOLATION_PASSED=%', v_passed;
END
$$;

ROLLBACK;
