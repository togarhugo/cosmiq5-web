-- Run ONCE on an existing database:
--   npx wrangler d1 execute cosmiq --remote --file=migrations/0013_key_scope.sql
-- What an API key may read: 'dives' = the dive log only (every key made so far), 'all' = everything in the app (profile, places, certificates, regulator, trips).
ALTER TABLE api_keys ADD COLUMN scope TEXT NOT NULL DEFAULT 'dives';
