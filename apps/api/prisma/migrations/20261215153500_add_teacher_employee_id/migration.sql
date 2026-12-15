-- Add school-scoped encrypted Employee ID and blind index to TEACHER memberships

ALTER TABLE "app"."school_memberships"
  ADD COLUMN "employee_id_encrypted" TEXT,
  ADD COLUMN "employee_id_hash" TEXT;

-- Enforce per-school uniqueness for Employee IDs when present
CREATE UNIQUE INDEX "uq_school_memberships_employee_id_per_school"
  ON "app"."school_memberships" ("school_id", "employee_id_hash")
  WHERE "employee_id_hash" IS NOT NULL;

-- Enforce paired encrypted/hash values
ALTER TABLE "app"."school_memberships"
  ADD CONSTRAINT "chk_school_memberships_employee_id_pair"
  CHECK (
    ("employee_id_encrypted" IS NULL AND "employee_id_hash" IS NULL)
    OR ("employee_id_encrypted" IS NOT NULL AND "employee_id_hash" IS NOT NULL)
  );

-- Restrict Employee ID columns to TEACHER memberships only
ALTER TABLE "app"."school_memberships"
  ADD CONSTRAINT "chk_school_memberships_employee_id_teacher_only"
  CHECK (
    "role" = 'TEACHER'::"app"."membership_role"
    OR ("employee_id_encrypted" IS NULL AND "employee_id_hash" IS NULL)
  );
