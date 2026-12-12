-- Run ONCE on an existing database (before deploying the code that uses it):
--   npx wrangler d1 execute cosmiq --remote --file=migrations/0015_google_avatar.sql
-- The Google profile picture, copied at each Google sign-in. It is shown until the person uploads their own picture (profiles.avatar).
ALTER TABLE profiles ADD COLUMN google_avatar TEXT;
