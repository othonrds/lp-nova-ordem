-- Enable RLS on the tracking_events table (if not already enabled)
ALTER TABLE tracking_events ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow anonymous inserts for tracking" ON tracking_events;
DROP POLICY IF EXISTS "Allow service role to read tracking data" ON tracking_events;
DROP POLICY IF EXISTS "Allow service role to insert tracking data" ON tracking_events;

-- Create policy to allow inserts from anonymous users
CREATE POLICY "Allow anonymous inserts for tracking" 
  ON tracking_events FOR INSERT 
  TO anon
  WITH CHECK (true);

-- Create policy to allow reads from service role
CREATE POLICY "Allow service role to read tracking data" 
  ON tracking_events FOR SELECT 
  USING (true);

-- Create policy to allow service role to insert tracking data
CREATE POLICY "Allow service role to insert tracking data" 
  ON tracking_events FOR INSERT 
  WITH CHECK (true); 