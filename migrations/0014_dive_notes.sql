-- Run ONCE on an existing database:
--   npx wrangler d1 execute cosmiq --remote --file=migrations/0014_dive_notes.sql
-- A note and a buddy per dive (Dive page). Private: they are not copied when a dive log is shared with another person.
ALTER TABLE dives ADD COLUMN note TEXT NOT NULL DEFAULT '';
ALTER TABLE dives ADD COLUMN buddy TEXT NOT NULL DEFAULT '';
