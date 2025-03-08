-- Add user_id column to tracking_events table if it doesn't exist
ALTER TABLE tracking_events 
ADD COLUMN IF NOT EXISTS user_id TEXT;

-- Create an index on user_id for faster queries
CREATE INDEX IF NOT EXISTS idx_tracking_events_user_id 
ON tracking_events(user_id); 