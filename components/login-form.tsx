"use client";
import type React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/contexts/AuthContext";
import type { ApiErrorResponse, GoogleAPIErorrResponse} from "@/types/api-errors";
import { apiGet } from "@/utils/api";
import toast from "react-hot-toast";
import Image from "next/image";
import { Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react";

interface GoogleAuthResponse {
  success: boolean;
  authUrl?: string;
}

interface LoginFormProps {
  mode: "signin" | "signup";
}

interface LoginResponse {
  success?: boolean;
  message?: string;
  data?: {
    message: string;
    email?: string;
    expires_in?: string;
    tokens?: {
      access: string;
      refresh: string;
    };
  };
  status?: number;
}

export default function LoginForm({ mode }: LoginFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  
  const router = useRouter();
  const { isLoading: authLoading } = useAuth();

  useEffect(() => {
    // Check if mobile on mount and resize
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    console.log("🚀 Starting login process...");

    try {
      console.log("🌐 Making direct fetch request...");
      const fetchResponse = await fetch("/api/proxy/api/v1/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });
      
      console.log("📡 Fetch response status:", fetchResponse.status);
      console.log("📡 Fetch response ok:", fetchResponse.ok);
      
      const responseText = await fetchResponse.text();
      console.log("📄 Raw response text:", responseText);
      
      let response: LoginResponse;
      try {
        response = JSON.parse(responseText);
        console.log("✅ Successfully parsed JSON");
      } catch (parseError) {
        console.log("❌ JSON parse error:", parseError);
        throw new Error("Invalid JSON response from server");
      }

      console.log("🔍 Login response received:", response);

      if (response.success || response.message || response.data) {
        console.log("✅ Redirect condition met, navigating to OTP page...");
        
        const successMessage = response.message || response.data?.message || "OTP sent successfully!";
        console.log("🎉 Success message:", successMessage);
        toast.success(successMessage);
        
        console.log("🔀 Calling router.push...");
        router.push(`/login-otp?email=${encodeURIComponent(formData.email)}`);
        console.log("✅ Router.push called successfully");
      } else {
        console.log("❌ Redirect condition NOT met");
        toast.error("Login response received but redirect condition not met");
      }
    } catch (error: unknown) {
      console.log("🚨 Caught error:", error);
      const apiError = error as GoogleAPIErorrResponse;
      toast.error(
        apiError?.data?.error ||
          "Login failed. Please check your credentials and try again."
      );
    } finally {
      setIsLoading(false);
      console.log("🏁 Login process finished");
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    
    try {
      const returnUrl = `${window.location.origin}/`;
      const response = await apiGet<GoogleAuthResponse>(`/api/v1/google?json=true&returnUrl=${encodeURIComponent(returnUrl)}`);

      if (response.success && response.authUrl) {
        localStorage.setItem('oauth_intent', 'signin');
        window.location.href = response.authUrl;
      } else {
        throw new Error('Failed to get Google OAuth URL');
      }
    } catch (error: unknown) {
      console.log("🚨 Google login error:", error);
      const apiError = error as ApiErrorResponse;
      toast.error(apiError.message || "Google login failed. Please try again.");
      setGoogleLoading(false);
    }
  };

  // Show loading state while auth is being determined
  if (authLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-8 sm:py-12">
        <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-t-2 border-b-2 border-blue-600 mb-3 sm:mb-4"></div>
        <p className="text-xs sm:text-sm text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4 sm:space-y-6">
      {/* Logo - Responsive sizing */}
      <div className="text-center">
        <Image
          src="/Bluerootsmain.webp"
          alt="BlueRoots"
          width={isMobile ? 60 : 80}
          height={isMobile ? 20 : 27}
          className="mx-auto"
          priority
        />
      </div>

      {/* Login Container - Remove nested container since it's already in a card */}
      <div>
        {/* Header - Responsive text sizes */}
        <div className="text-center mb-4 sm:mb-6">
          <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 mb-1 sm:mb-2">
            Welcome back
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-600">
            Sign in to access your dashboard
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {/* Google Sign In Button - Responsive sizing */}
          <Button
            onClick={handleGoogleLogin}
            disabled={googleLoading || isLoading}
            className="w-full bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 h-10 sm:h-11 md:h-12 transition-colors text-sm sm:text-base"
            type="button"
          >
            {googleLoading ? (
              <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-t-2 border-b-2 border-gray-500 mr-2 sm:mr-3"></div>
            ) : (
              <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
            )}
            <span className="font-medium text-xs sm:text-sm md:text-base">Continue with Google</span>
          </Button>

          {/* Divider - Responsive sizing */}
          <div className="relative my-4 sm:my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-xs sm:text-sm uppercase">
              <span className="bg-white px-2 text-gray-500 font-medium">Or</span>
            </div>
          </div>

          {/* Login Form - Responsive input sizes */}
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div className="space-y-2 sm:space-y-3">
              <div className="relative">
                <Mail className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-3 w-3 sm:h-4 sm:w-4" />
                <Input
                  type="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="pl-8 sm:pl-10 h-10 sm:h-11 md:h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-sm sm:text-base"
                  required
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-3 w-3 sm:h-4 sm:w-4" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="pl-8 sm:pl-10 pr-8 sm:pr-10 h-10 sm:h-11 md:h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500 text-sm sm:text-base"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-3 w-3 sm:h-4 sm:w-4" /> : <Eye className="h-3 w-3 sm:h-4 sm:w-4" />}
                </button>
              </div>
            </div>

            {/* Options - Responsive text and spacing */}
            <div className="flex items-center justify-between text-xs sm:text-sm space-x-2">
              <div className="flex items-center">
                <Checkbox
                  id="rememberMe"
                  checked={formData.rememberMe}
                  onCheckedChange={(checked) => handleInputChange("rememberMe", !!checked)}
                  className="h-3 w-3 sm:h-4 sm:w-4"
                />
                <label htmlFor="rememberMe" className="ml-1 sm:ml-2 text-gray-700">
                  Remember me
                </label>
              </div>
              <a href="/forgot-password" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Submit Button - Responsive sizing */}
            <Button
              type="submit"
              disabled={isLoading || googleLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium h-10 sm:h-11 md:h-12 transition-colors text-sm sm:text-base"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <div className="animate-spin h-3 w-3 sm:h-4 sm:w-4 border-2 border-white border-t-transparent rounded-full mr-1 sm:mr-2" />
                  Signing in...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  <LogIn className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  Sign in
                </span>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
