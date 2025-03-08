// Tracking utility for SabioAdv - Updated for Cloudflare Pages
import type { TrackingEvent } from '@/types/events';
import { getUserId } from './userId';

// Track which events have been sent to prevent duplicates
const trackedEvents: Record<string, Set<string>> = {
  pageview: new Set<string>(),
  vsl_play: new Set<string>(),
  button_click: new Set<string>(),
  ai_video_play: new Set<string>()
};

// For debugging
console.log('Tracking module loaded');

export async function trackEvent(
  event: TrackingEvent['event'], 
  buttonLocation?: string,
  timeToPlay?: number
) {
  try {
    // Get the user ID
    const userId = getUserId();
    
    // Create a unique key for this event
    const eventKey = buttonLocation ? `${buttonLocation}` : 'default';
    
    console.log(`Attempting to track: ${event}${buttonLocation ? ` at ${buttonLocation}` : ''} for user ${userId}`);
    console.log(`Current tracked events for ${event}:`, Array.from(trackedEvents[event]));
    
    // Check if this exact event has already been tracked
    if (trackedEvents[event].has(eventKey)) {
      console.log(`Event already tracked: ${event}${buttonLocation ? ` at ${buttonLocation}` : ''}`);
      return;
    }
    
    // Mark this event as tracked
    trackedEvents[event].add(eventKey);
    console.log(`Added to tracked events. New list:`, Array.from(trackedEvents[event]));
    
    console.log(`Tracking event: ${event}${buttonLocation ? ` at ${buttonLocation}` : ''} for user ${userId}`);
    
    const data = {
      event_type: event,
      button_location: buttonLocation || null,
      timestamp: new Date().toISOString(),
      user_id: userId,
      time_to_play: timeToPlay || null
    };

    console.log('Sending data to Supabase:', data);
    
    // Use direct fetch instead of Supabase client
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    let supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY || '';
    
    // Clean up key (remove any extra quotes)
    supabaseKey = supabaseKey.replace(/^["']|["']$/g, '');
    
    console.log('Supabase URL:', supabaseUrl);
    console.log('Supabase Key available:', !!supabaseKey);
    console.log('Supabase Key length:', supabaseKey.length);
    
    if (!supabaseUrl || !supabaseKey) {
      console.error('Supabase URL or key not available');
      return;
    }
    
    console.log('Making fetch request to:', `${supabaseUrl}/rest/v1/tracking_events`);
    
    const response = await fetch(`${supabaseUrl}/rest/v1/tracking_events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify([data])
    });
    
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      const errorData = await response.json();
      console.error('Supabase error:', errorData);
    } else {
      console.log('Successfully tracked event');
    }
  } catch (error) {
    console.error('Failed to track event:', error);
    console.error('Error details:', error);
  }
} 