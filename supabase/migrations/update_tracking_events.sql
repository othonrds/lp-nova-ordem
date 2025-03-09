-- Add timeToPlay column if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'tracking_events' 
        AND column_name = 'timeToPlay'
    ) THEN
        ALTER TABLE tracking_events 
        ADD COLUMN "timeToPlay" INTEGER;
    END IF;
END $$;

-- Drop the old time_to_play column if it exists
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'tracking_events' 
        AND column_name = 'time_to_play'
    ) THEN
        ALTER TABLE tracking_events 
        DROP COLUMN time_to_play;
    END IF;
END $$; 