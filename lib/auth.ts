import Cookies from "js-cookie";

// Interface for decoded JWT payload
interface DecodedToken {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  role: string;
  profile_picture: string;
  status: string;
  google_id?: string;
  email_verified: boolean;
  created_via: string;
  iat: number;
  exp: number;
}

// Decode JWT payload without verification (client-side only)
const decodeJWTPayload = (token: string): DecodedToken | null => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const payload = parts[1];
    // Add padding if needed for base64 decoding
    const paddedPayload = payload + '='.repeat((4 - payload.length % 4) % 4);
    const decoded = JSON.parse(atob(paddedPayload));
    
    return decoded as DecodedToken;
  } catch (error) {
    console.error('Error decoding JWT:', error);
    return null;
  }
};

export const getAuthToken = () => {
  // Check for OAuth tokens first (set by backend)
  const accessToken = Cookies.get("accessToken");
  if (accessToken) {
    return accessToken;
  }
  
  // Fallback to manual login token
  return Cookies.get("token");
};

export const getRefreshToken = () => {
  return Cookies.get("refreshToken");
};

// Extract user data from JWT token (primary method)
export const getUserFromToken = (): DecodedToken | null => {
  const token = getAuthToken();
  if (!token) return null;
  
  const decoded = decodeJWTPayload(token);
  if (!decoded) return null;
  
  // Check if token is expired
  const currentTime = Math.floor(Date.now() / 1000);
  if (decoded.exp && decoded.exp < currentTime) {
    console.warn('Access token expired');
    return null;
  }
  
  return decoded;
};

// Backward compatibility - fallback to cookie if no token data
export const getUserData = () => {
  // First try to get from token (new way)
  const userFromToken = getUserFromToken();
  if (userFromToken) return userFromToken;
  
  // Fallback to old cookie method for backward compatibility
  const user = Cookies.get("user");
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  const token = getAuthToken();
  if (!token) return false;
  
  // Check if token is valid and not expired
  const user = getUserFromToken();
  return !!user;
};

export const logout = async () => {
  try {
    // Clear all possible authentication cookies
    Cookies.remove("token", { path: "/" });
    Cookies.remove("accessToken", { path: "/" });
    Cookies.remove("refreshToken", { path: "/" });
    Cookies.remove("user", { path: "/" });

    // Redirect to login page
    window.location.href = "/login";
  } catch (error) {
    console.error("Logout failed:", error);
    // Fallback redirect if something goes wrong
    window.location.href = "/login";
  }
};

// Set tokens from OAuth callback (if needed for future use)
export const setOAuthTokens = (accessToken: string, refreshToken: string, userData?: DecodedToken) => {
  Cookies.set("accessToken", accessToken, {
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
  
  Cookies.set("refreshToken", refreshToken, {
    secure: process.env.NODE_ENV === "production", 
    sameSite: "lax",
    path: "/",
  });

  // Keep for backward compatibility if userData is provided
  if (userData) {
    Cookies.set("user", JSON.stringify(userData), {
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax", 
      path: "/",
    });
  }
};

// Check if user has specific role
export const hasRole = (role: string): boolean => {
  const user = getUserFromToken();
  return user?.role === role;
};

// Check if user is OAuth user
export const isOAuthUser = (): boolean => {
  const user = getUserFromToken();
  return !!user?.google_id;
};

// Get user's full name
export const getUserDisplayName = (): string => {
  const user = getUserFromToken();
  return user?.full_name || user?.email || 'User';
};
