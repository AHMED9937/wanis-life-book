-- Book language: each life book is written and read aloud in one language.
-- Written idempotently so re-running against an already-migrated database is safe.

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'book_language') THEN
    CREATE TYPE "book_language" AS ENUM ('ar', 'en');
  END IF;
END
$$;

-- Existing books stay Arabic, which is what they were recorded in.
ALTER TABLE "life_books"
  ADD COLUMN IF NOT EXISTS "language" "book_language" NOT NULL DEFAULT 'ar';
