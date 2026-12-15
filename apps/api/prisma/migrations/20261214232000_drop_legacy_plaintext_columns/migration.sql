-- Phase B: Enforce NOT NULL on required encrypted columns and drop legacy plaintext PII columns.
-- Pre-condition: All existing records are encrypted and verified; legacy plaintext columns are scrubbed.

-- 1. Abort if any unencrypted rows remain
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM "app"."schools"
    WHERE "name_encrypted" IS NULL OR "name_hash" IS NULL
       OR "code_encrypted" IS NULL OR "code_hash" IS NULL
       OR "city_encrypted" IS NULL
  ) THEN
    RAISE EXCEPTION 'Phase B aborted: unbackfilled rows remain in app.schools';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "app"."users"
    WHERE "email_encrypted" IS NULL OR "email_hash" IS NULL
       OR "full_name_encrypted" IS NULL
  ) THEN
    RAISE EXCEPTION 'Phase B aborted: unbackfilled rows remain in app.users';
  END IF;

  IF EXISTS (
    SELECT 1 FROM "app"."students"
    WHERE "admission_no_encrypted" IS NULL OR "admission_no_hash" IS NULL
       OR "first_name_encrypted" IS NULL OR "last_name_encrypted" IS NULL
  ) THEN
    RAISE EXCEPTION 'Phase B aborted: unbackfilled rows remain in app.students';
  END IF;
END
$$;

-- 2. Enforce NOT NULL on required encrypted columns and drop legacy plaintext columns
ALTER TABLE "app"."schools"
    ALTER COLUMN "name_encrypted" SET NOT NULL,
    ALTER COLUMN "name_hash" SET NOT NULL,
    ALTER COLUMN "code_encrypted" SET NOT NULL,
    ALTER COLUMN "code_hash" SET NOT NULL,
    ALTER COLUMN "city_encrypted" SET NOT NULL;

DROP INDEX IF EXISTS "app"."schools_code_key";
ALTER TABLE "app"."schools"
    DROP COLUMN IF EXISTS "name",
    DROP COLUMN IF EXISTS "code",
    DROP COLUMN IF EXISTS "city",
    DROP COLUMN IF EXISTS "email",
    DROP COLUMN IF EXISTS "phone",
    DROP COLUMN IF EXISTS "address";

ALTER TABLE "app"."users"
    ALTER COLUMN "email_encrypted" SET NOT NULL,
    ALTER COLUMN "email_hash" SET NOT NULL,
    ALTER COLUMN "full_name_encrypted" SET NOT NULL;

DROP INDEX IF EXISTS "app"."users_email_key";
ALTER TABLE "app"."users"
    DROP COLUMN IF EXISTS "email",
    DROP COLUMN IF EXISTS "full_name",
    DROP COLUMN IF EXISTS "phone";

ALTER TABLE "app"."students"
    ALTER COLUMN "admission_no_encrypted" SET NOT NULL,
    ALTER COLUMN "admission_no_hash" SET NOT NULL,
    ALTER COLUMN "first_name_encrypted" SET NOT NULL,
    ALTER COLUMN "last_name_encrypted" SET NOT NULL;

DROP INDEX IF EXISTS "app"."students_school_id_admission_no_key";
ALTER TABLE "app"."students"
    DROP COLUMN IF EXISTS "admission_no",
    DROP COLUMN IF EXISTS "first_name",
    DROP COLUMN IF EXISTS "last_name",
    DROP COLUMN IF EXISTS "date_of_birth";

ALTER TABLE "app"."student_enrollments"
    DROP COLUMN IF EXISTS "roll_number";
