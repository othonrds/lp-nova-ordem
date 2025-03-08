export type TrackingEvent = {
  event: 'pageview' | 'vsl_play' | 'button_click' | 'ai_video_play';
  buttonLocation?: string; // Only for button_click events
  timestamp: number;
  userId: string; // Unique identifier for the user
}; 