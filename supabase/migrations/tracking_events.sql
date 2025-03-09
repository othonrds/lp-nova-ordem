-- Create tracking_events table
CREATE TABLE IF NOT EXISTS tracking_events (
  id BIGSERIAL PRIMARY KEY,
  event_type TEXT NOT NULL,
  button_location TEXT,
  timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  user_id TEXT,
  "timeToPlay" INTEGER -- Time in milliseconds from page load to VSL play
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_tracking_events_event_type ON tracking_events(event_type);
CREATE INDEX IF NOT EXISTS idx_tracking_events_timestamp ON tracking_events(timestamp);
CREATE INDEX IF NOT EXISTS idx_tracking_events_user_id ON tracking_events(user_id);

-- Set up RLS (Row Level Security)
ALTER TABLE tracking_events ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts from anonymous users (for client-side tracking)
CREATE POLICY "Allow anonymous inserts for tracking" 
  ON tracking_events FOR INSERT 
  TO anon
  WITH CHECK (true);

-- Create policy to allow reads only for authenticated users
CREATE POLICY "Allow reads from authenticated users only" 
  ON tracking_events FOR SELECT 
  TO authenticated
  USING (true); 