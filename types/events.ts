export type TrackingEvent = {
  event: 'pageview' | 'vsl_play' | 'button_click' | 'ai_video_play' | 'reach_2min' | 'vsl_complete';
  buttonLocation?: string; // Only for button_click events
  timestamp: number;
  userId: string; // Unique identifier for the user
  timeToPlay?: number; // Time in milliseconds from page load to VSL play
}; 