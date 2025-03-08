// Generate a random user ID
function generateUserId(): string {
  return 'user_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// Get the user ID from localStorage or generate a new one
export function getUserId(): string {
  if (typeof window === 'undefined') {
    return 'server_side';
  }
  
  let userId = localStorage.getItem('sabioadv_user_id');
  
  if (!userId) {
    userId = generateUserId();
    localStorage.setItem('sabioadv_user_id', userId);
  }
  
  return userId;
} 