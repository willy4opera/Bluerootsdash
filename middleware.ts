import { NextRequest, NextResponse } from "next/server";

// Helper function to decode JWT payload without verification (server-side)
function decodeJWTPayload(token: string): any | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const payload = parts[1];
    // Add padding if needed for base64 decoding
    const paddedPayload = payload + '='.repeat((4 - payload.length % 4) % 4);
    const decoded = JSON.parse(atob(paddedPayload));
    
    return decoded;
  } catch (error) {
    // console.error('Error decoding JWT in middleware:', error);
    return null;
  }
}

// Check for valid (non-expired) token
function hasValidAuthToken(request: NextRequest): boolean {
  const accessToken = request.cookies.get("accessToken")?.value;
  const token = request.cookies.get("token")?.value;
  
  const tokenToCheck = accessToken || token;
  
  if (!tokenToCheck) return false;
  
  // Decode and check expiration
  const decoded = decodeJWTPayload(tokenToCheck);
  if (!decoded) return false;
  
  // Check if token is expired
  const currentTime = Math.floor(Date.now() / 1000);
  if (decoded.exp && decoded.exp < currentTime) {
    console.log('Middleware: Token is expired');
    return false;
  }
  
  return true;
}

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  // Skip middleware for static files and API routes
  if (
    path.startsWith('/_next/') || 
    path.startsWith('/api/') || 
    path.includes('.') || // Skip files with extensions
    path === '/favicon.ico'
  ) {
    return NextResponse.next();
  }
  
  // Public paths that don't require authentication
  const publicPaths = [
    "/", "/login", "/register", "/signup", "/login-otp", 
    "/about", "/blog", "/help", "/compliance",
     // Public campaign viewing pages
  ];
  
  // Check if current path is public
  const isPublicPath = publicPaths.some(publicPath => {
    return path === publicPath || (publicPath !== "/" && path.startsWith(publicPath + "/"));
  });
  
  // Check if current path is admin/protected
  const isAdminPath = path.startsWith("/admin") || path.startsWith("/dashboard");
  
  const isAuthenticated = hasValidAuthToken(request);
  
  // Special case: OAuth success redirect - always allow
  if (request.nextUrl.searchParams.get("oauth_success") === "true") {
    // console.log("  - OAuth success detected, allowing access");
    return NextResponse.next();
  }

  // Redirect authenticated users away from login page
  if (path === "/login" && isAuthenticated) {
    // console.log("  - Redirecting authenticated user from login to admin");
    return NextResponse.redirect(new URL("/admin/dashboard", request.nextUrl));
  }

  // If user is on login page and has expired token, clear cookies and allow access to login
  if (path === "/login" && !isAuthenticated) {
    const accessToken = request.cookies.get("accessToken")?.value;
    const token = request.cookies.get("token")?.value;
    
    if (accessToken || token) {
      // console.log("  - Found expired token on login page, clearing cookies");
      const response = NextResponse.next();
      response.cookies.delete("accessToken");
      response.cookies.delete("token");
      response.cookies.delete("refreshToken");
      response.cookies.delete("user");
      return response;
    }
  }

  // Protect admin routes
  if (isAdminPath && !isAuthenticated) {
    console.log("  - Redirecting unauthenticated user from admin to login");
    const response = NextResponse.redirect(new URL("/login", request.nextUrl));
    // Clear any expired tokens
    response.cookies.delete("accessToken");
    response.cookies.delete("token");
    response.cookies.delete("refreshToken");
    response.cookies.delete("user");
    return response;
  }

  // Allow everything else
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)  
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - Files with extensions
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.).*)',
  ],
};
