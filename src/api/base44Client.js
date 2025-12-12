import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "693c5e03db9488ec239b48a0", 
  requiresAuth: true // Ensure authentication is required for all operations
});
