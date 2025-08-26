"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { getUserFromToken, logout as authLogout, getAuthToken, setOAuthTokens } from '@/lib/auth';
import Cookies from 'js-cookie';

export interface User {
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
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isOAuthUser: boolean;
  refreshUser: () => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const clearExpiredTokens = () => {
    console.log('AuthProvider: Clearing expired tokens');
    Cookies.remove("token", { path: "/" });
    Cookies.remove("accessToken", { path: "/" });
    Cookies.remove("refreshToken", { path: "/" });
    Cookies.remove("user", { path: "/" });
  };

  // Enhanced OAuth success detection and token handling
  const handleOAuthSuccess = async (): Promise<boolean> => {
    try {
      // Check for OAuth success in URL
      const urlParams = new URLSearchParams(window.location.search);
      const oauthSuccess = urlParams.get('oauth_success');
      const provider = urlParams.get('provider');
      const userId = urlParams.get('user_id');

      if (oauthSuccess === 'true' && provider === 'google') {
        console.log('🔑 AuthProvider: OAuth success detected, fetching tokens...');
        console.log('🔑 AuthProvider: Provider:', provider, 'User ID:', userId);
        
        try {
          // Call our new token endpoint to get tokens from HTTP-only cookies
          const response = await fetch('/api/proxy/api/v1/google/tokens');
          const data = await response.json();
          
          if (data.success && data.data) {
            const { user: oauthUser, tokens } = data.data;
            
            console.log('✅ AuthProvider: OAuth tokens received:', {
              userId: oauthUser.id,
              email: oauthUser.email,
              name: oauthUser.full_name,
              hasTokens: !!(tokens.access && tokens.refresh),
              provider: 'google'
            });
            
            // Store tokens using existing auth system
            setOAuthTokens(tokens.access, tokens.refresh, oauthUser);
            
            // Update auth state
            setUser(oauthUser);
            
            console.log('🎉 AuthProvider: OAuth login complete!');
            
            // Clean URL parameters
            const newUrl = window.location.pathname;
            window.history.replaceState({}, document.title, newUrl);
            
            return true; // OAuth success handled
            
          } else {
            // console.error('❌ AuthProvider: Failed to get OAuth tokens:', data);
          }
        } catch (error) {
          // console.error('❌ AuthProvider: OAuth token fetch error:', error);
        }
      }
      
      return false; // No OAuth success to handle
    } catch (error) {
      // console.error('❌ AuthProvider: Error in handleOAuthSuccess:', error);
      return false;
    }
  };

  const refreshUser = async () => {
    try {
      console.log('AuthProvider: Refreshing user...');
      
      // First check if this is an OAuth success redirect
      const wasOAuthSuccess = await handleOAuthSuccess();
      if (wasOAuthSuccess) {
        console.log('AuthProvider: OAuth success handled, skipping normal token check');
        return;
      }
      
      // Normal token check flow
      const token = getAuthToken();
      console.log('AuthProvider: Token exists:', !!token);
      console.log('AuthProvider: Token preview:', token ? `${token.substring(0, 20)}...` : 'None');
      
      if (!token) {
        console.log('AuthProvider: No token found, setting user to null');
        setUser(null);
        return;
      }

      const userData = getUserFromToken();
      console.log('AuthProvider: User data from token:', userData ? 'Found' : 'None');
      console.log('AuthProvider: User details:', userData ? {
        id: userData.id,
        email: userData.email,
        name: userData.full_name,
        isOAuth: !!userData.google_id
      } : 'None');
      
      if (!userData) {
        // Token exists but is invalid/expired, clear it
        console.log('AuthProvider: Token is invalid/expired, clearing cookies');
        clearExpiredTokens();
        setUser(null);
        return;
      }
      
      setUser(userData);
    } catch (error) {
      // console.error('AuthProvider: Error getting user from token:', error);
      // Clear potentially corrupted tokens
      clearExpiredTokens();
      setUser(null);
    }
  };

  useEffect(() => {
    console.log('AuthProvider: Initial setup');
    
    // Initial load with OAuth detection
    refreshUser().finally(() => {
      setIsLoading(false);
    });

    // Set up periodic token checking (every 5 minutes)
    const interval = setInterval(() => {
      console.log('AuthProvider: Periodic token check');
      refreshUser();
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  // Also refresh when the page regains focus (useful for OAuth redirects)
  useEffect(() => {
    const handleFocus = () => {
      console.log('AuthProvider: Page focused, refreshing user');
      refreshUser();
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  // Compute isAuthenticated based on user state and valid token
  const isAuthenticated = !!user && !!getAuthToken();

  console.log('AuthProvider: Current state:', {
    hasUser: !!user,
    hasToken: !!getAuthToken(),
    isAuthenticated,
    isLoading,
    userEmail: user?.email,
    isOAuth: !!user?.google_id
  });

  const contextValue: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    isOAuthUser: !!user?.google_id,
    refreshUser,
    logout: authLogout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};
