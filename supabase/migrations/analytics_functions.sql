-- Drop existing policies first
DROP POLICY IF EXISTS "Allow anonymous inserts for tracking" ON tracking_events;
DROP POLICY IF EXISTS "Allow service role to read tracking data" ON tracking_events;

-- Create policies
CREATE POLICY "Allow anonymous inserts for tracking" 
  ON tracking_events FOR INSERT 
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow service role to read tracking data" 
  ON tracking_events FOR SELECT 
  USING (true);

-- Drop existing functions first to avoid conflicts
DROP FUNCTION IF EXISTS get_event_counts(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE);
DROP FUNCTION IF EXISTS get_user_counts(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE);
DROP FUNCTION IF EXISTS get_daily_counts(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE);
DROP FUNCTION IF EXISTS get_reach_2min_stats(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE);
DROP FUNCTION IF EXISTS get_vsl_complete_stats(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE);

-- Function to get event counts by type with date filter
CREATE OR REPLACE FUNCTION get_event_counts(
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE
)
RETURNS TABLE (
  event_type TEXT,
  count BIGINT,
  date DATE,
  button_location TEXT
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    te.event_type, 
    COUNT(*)::BIGINT,
    DATE(te.timestamp),
    te.button_location
  FROM tracking_events te
  WHERE 
    (start_date IS NULL OR te.timestamp >= start_date) AND
    (end_date IS NULL OR te.timestamp <= end_date)
  GROUP BY te.event_type, DATE(te.timestamp), te.button_location
  ORDER BY DATE(te.timestamp), count DESC;
END;
$$;

-- Function to get event counts by user with date filter
CREATE OR REPLACE FUNCTION get_user_counts(
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE
)
RETURNS TABLE (
  user_id TEXT,
  count BIGINT,
  first_seen TIMESTAMP WITH TIME ZONE,
  last_seen TIMESTAMP WITH TIME ZONE
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    te.user_id, 
    COUNT(*)::BIGINT,
    MIN(te.timestamp) as first_seen,
    MAX(te.timestamp) as last_seen
  FROM tracking_events te
  WHERE 
    te.user_id IS NOT NULL AND
    (start_date IS NULL OR te.timestamp >= start_date) AND
    (end_date IS NULL OR te.timestamp <= end_date)
  GROUP BY te.user_id
  ORDER BY count DESC;
END;
$$;

-- Function to get daily event counts
CREATE OR REPLACE FUNCTION get_daily_counts(
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE
)
RETURNS TABLE (
  date DATE,
  event_type TEXT,
  count BIGINT
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    DATE(te.timestamp) as date,
    te.event_type,
    COUNT(*)::BIGINT
  FROM tracking_events te
  WHERE 
    (start_date IS NULL OR te.timestamp >= start_date) AND
    (end_date IS NULL OR te.timestamp <= end_date)
  GROUP BY DATE(te.timestamp), te.event_type
  ORDER BY date ASC;
END;
$$;

-- Function to get average time to play VSL
CREATE OR REPLACE FUNCTION get_time_to_play_stats(
  start_date TIMESTAMP WITH TIME ZONE DEFAULT NULL,
  end_date TIMESTAMP WITH TIME ZONE DEFAULT NULL
)
RETURNS TABLE (
  avg_time_to_play NUMERIC,
  min_time_to_play INTEGER,
  max_time_to_play INTEGER,
  median_time_to_play NUMERIC
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    AVG(time_to_play)::NUMERIC as avg_time_to_play,
    MIN(time_to_play) as min_time_to_play,
    MAX(time_to_play) as max_time_to_play,
    PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY time_to_play)::NUMERIC as median_time_to_play
  FROM tracking_events te
  WHERE 
    event_type = 'vsl_play' AND
    time_to_play IS NOT NULL AND
    (start_date IS NULL OR te.timestamp >= start_date) AND
    (end_date IS NULL OR te.timestamp <= end_date);
END;
$$;

-- Function to get conversion rates
CREATE OR REPLACE FUNCTION get_conversion_rates(
  start_date TIMESTAMP WITH TIME ZONE DEFAULT NULL,
  end_date TIMESTAMP WITH TIME ZONE DEFAULT NULL
)
RETURNS TABLE (
  total_pageviews BIGINT,
  total_vsl_plays BIGINT,
  conversion_rate NUMERIC
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  pageviews BIGINT;
  vsl_plays BIGINT;
BEGIN
  -- Get pageviews count
  SELECT COUNT(*) INTO pageviews
  FROM tracking_events te
  WHERE 
    event_type = 'pageview' AND
    (start_date IS NULL OR te.timestamp >= start_date) AND
    (end_date IS NULL OR te.timestamp <= end_date);

  -- Get VSL plays count
  SELECT COUNT(*) INTO vsl_plays
  FROM tracking_events te
  WHERE 
    event_type = 'vsl_play' AND
    (start_date IS NULL OR te.timestamp >= start_date) AND
    (end_date IS NULL OR te.timestamp <= end_date);

  RETURN QUERY
  SELECT 
    pageviews as total_pageviews,
    vsl_plays as total_vsl_plays,
    CASE 
      WHEN pageviews > 0 THEN (vsl_plays::NUMERIC / pageviews::NUMERIC * 100)
      ELSE 0
    END as conversion_rate;
END;
$$;

-- Function to get unique users who reached 2 minutes
CREATE OR REPLACE FUNCTION get_reach_2min_stats(
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE
)
RETURNS TABLE (
  total_unique_users BIGINT,
  percentage_of_plays NUMERIC
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  total_vsl_plays BIGINT;
BEGIN
  -- Get total unique users who played VSL
  SELECT COUNT(DISTINCT user_id) INTO total_vsl_plays
  FROM tracking_events
  WHERE event_type = 'vsl_play'
  AND (start_date IS NULL OR timestamp >= start_date)
  AND (end_date IS NULL OR timestamp <= end_date);

  RETURN QUERY
  SELECT 
    COUNT(DISTINCT user_id)::BIGINT as total_unique_users,
    CASE 
      WHEN total_vsl_plays > 0 
      THEN (COUNT(DISTINCT user_id)::NUMERIC / total_vsl_plays::NUMERIC * 100)
      ELSE 0
    END as percentage_of_plays
  FROM tracking_events
  WHERE event_type = 'reach_2min'
  AND (start_date IS NULL OR timestamp >= start_date)
  AND (end_date IS NULL OR timestamp <= end_date);
END;
$$;

-- Function to get unique users who completed the VSL
CREATE OR REPLACE FUNCTION get_vsl_complete_stats(
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE
)
RETURNS TABLE (
  total_unique_users BIGINT,
  percentage_of_plays NUMERIC
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  total_vsl_plays BIGINT;
BEGIN
  -- Get total unique users who played VSL
  SELECT COUNT(DISTINCT user_id) INTO total_vsl_plays
  FROM tracking_events
  WHERE event_type = 'vsl_play'
  AND (start_date IS NULL OR timestamp >= start_date)
  AND (end_date IS NULL OR timestamp <= end_date);

  RETURN QUERY
  SELECT 
    COUNT(DISTINCT user_id)::BIGINT as total_unique_users,
    CASE 
      WHEN total_vsl_plays > 0 
      THEN (COUNT(DISTINCT user_id)::NUMERIC / total_vsl_plays::NUMERIC * 100)
      ELSE 0
    END as percentage_of_plays
  FROM tracking_events
  WHERE event_type = 'vsl_complete'
  AND (start_date IS NULL OR timestamp >= start_date)
  AND (end_date IS NULL OR timestamp <= end_date);
END;
$$;

-- Function to get unique pageviews
CREATE OR REPLACE FUNCTION get_unique_pageviews(
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE
)
RETURNS TABLE (
  total_unique_users BIGINT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COUNT(DISTINCT user_id)::BIGINT as total_unique_users
  FROM tracking_events
  WHERE 
    event_type = 'pageview' AND
    (start_date IS NULL OR timestamp >= start_date) AND
    (end_date IS NULL OR timestamp <= end_date);
END;
$$;

-- Grant access to the service role
GRANT EXECUTE ON FUNCTION get_event_counts(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE) TO service_role;
GRANT EXECUTE ON FUNCTION get_user_counts(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE) TO service_role;
GRANT EXECUTE ON FUNCTION get_daily_counts(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE) TO service_role;
GRANT EXECUTE ON FUNCTION get_time_to_play_stats(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE) TO service_role;
GRANT EXECUTE ON FUNCTION get_conversion_rates(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE) TO service_role;
GRANT EXECUTE ON FUNCTION get_reach_2min_stats(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE) TO service_role;
GRANT EXECUTE ON FUNCTION get_vsl_complete_stats(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE) TO service_role;
GRANT EXECUTE ON FUNCTION get_unique_pageviews(TIMESTAMP WITH TIME ZONE, TIMESTAMP WITH TIME ZONE) TO service_role; 