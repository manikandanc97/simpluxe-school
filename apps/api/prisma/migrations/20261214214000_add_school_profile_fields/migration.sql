-- Backward-compatible addition of school profile fields on app.schools.
-- Preserves existing records, RLS policies, triggers, and permissions.

ALTER TABLE "app"."schools"
    ADD COLUMN "city" TEXT NOT NULL DEFAULT '',
    ADD COLUMN "email" TEXT,
    ADD COLUMN "phone" TEXT,
    ADD COLUMN "address" TEXT;
