-- Phase A: Backward-compatible addition of AES-256-GCM encrypted columns and HMAC-SHA256 blind indexes.
-- Preserves all existing data, relationships, constraints, triggers, and RLS policies.
-- Legacy plaintext columns remain intact until backfill verification completes (Phase B).

-- 1. app.schools
ALTER TABLE "app"."schools"
    ADD COLUMN IF NOT EXISTS "name_encrypted" TEXT,
    ADD COLUMN IF NOT EXISTS "name_hash" TEXT,
    ADD COLUMN IF NOT EXISTS "code_encrypted" TEXT,
    ADD COLUMN IF NOT EXISTS "code_hash" TEXT,
    ADD COLUMN IF NOT EXISTS "city_encrypted" TEXT,
    ADD COLUMN IF NOT EXISTS "city_hash" TEXT,
    ADD COLUMN IF NOT EXISTS "email_encrypted" TEXT,
    ADD COLUMN IF NOT EXISTS "email_hash" TEXT,
    ADD COLUMN IF NOT EXISTS "phone_encrypted" TEXT,
    ADD COLUMN IF NOT EXISTS "address_encrypted" TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS "schools_code_hash_key" ON "app"."schools"("code_hash");
CREATE INDEX IF NOT EXISTS "schools_name_hash_idx" ON "app"."schools"("name_hash");
CREATE INDEX IF NOT EXISTS "schools_city_hash_idx" ON "app"."schools"("city_hash");

-- 2. app.users
ALTER TABLE "app"."users"
    ADD COLUMN IF NOT EXISTS "email_encrypted" TEXT,
    ADD COLUMN IF NOT EXISTS "email_hash" TEXT,
    ADD COLUMN IF NOT EXISTS "full_name_encrypted" TEXT,
    ADD COLUMN IF NOT EXISTS "phone_encrypted" TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS "users_email_hash_key" ON "app"."users"("email_hash");

-- 3. app.students (Child PII protection priority)
ALTER TABLE "app"."students"
    ADD COLUMN IF NOT EXISTS "admission_no_encrypted" TEXT,
    ADD COLUMN IF NOT EXISTS "admission_no_hash" TEXT,
    ADD COLUMN IF NOT EXISTS "first_name_encrypted" TEXT,
    ADD COLUMN IF NOT EXISTS "last_name_encrypted" TEXT,
    ADD COLUMN IF NOT EXISTS "date_of_birth_encrypted" TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS "students_school_id_admission_no_hash_key"
    ON "app"."students"("school_id", "admission_no_hash");

-- 4. app.student_enrollments
ALTER TABLE "app"."student_enrollments"
    ADD COLUMN IF NOT EXISTS "roll_number_encrypted" TEXT;
