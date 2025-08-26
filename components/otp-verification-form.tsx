"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, ArrowLeft, RefreshCw, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import Cookies from "js-cookie";
import api from "@/utils/api";
import { useAuth, User } from "@/contexts/AuthContext";
import { ApiErrorResponse } from "@/types/api-errors";

interface ApiResponse {
  success: boolean;
  data?: {
    user: User;
    tokens: {
      access: string;
      refresh: string;
    };
    message?: string;
  };
  message?: string;
}

export default function OTPVerificationForm() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const { refreshUser } = useAuth();

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return; // Prevent multiple characters

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError(""); // Clear error when user types

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    const newOtp = [...otp];

    for (let i = 0; i < pastedData.length && i < 6; i++) {
      if (/^\d$/.test(pastedData[i])) {
        newOtp[i] = pastedData[i];
      }
    }

    setOtp(newOtp);
    setError("");

    // Focus the next empty input or the last one
    const nextEmptyIndex = newOtp.findIndex((digit) => digit === "");
    if (nextEmptyIndex !== -1) {
      inputRefs.current[nextEmptyIndex]?.focus();
    } else {
      inputRefs.current[5]?.focus();
    }
  };

  // Simple, direct error messages
  const getUserFriendlyError = (error: unknown): string => {
    const apiError = error as ApiErrorResponse;
    try {
      // Check if it's a network/connection error
      if (
        !apiError.response &&
        (apiError.code === "NETWORK_ERROR" ||
          apiError.message?.includes("Network Error"))
      ) {
        return "No internet connection. Please check your connection and try again.";
      }

      // Check if it's a timeout apiError
      if (
        apiError.code === "ECONNABORTED" ||
        apiError.message?.includes("timeout")
      ) {
        return "Connection timeout. Please try again.";
      }

      // Handle HTTP response errors
      if (apiError.response) {
        const status = apiError.response.status;
        const responseData = apiError.response.data;

        // All 401 errors are treated as incorrect/expired OTP
        if (status === 401) {
          if (responseData?.error?.toLowerCase().includes("expired")) {
            return "OTP code has expired. Please request a new code.";
          } else {
            return "Incorrect OTP code. Please try again.";
          }
        }

        // Handle 400 errors (validation)
        if (status === 400) {
          return "Invalid request. Please check your input and try again.";
        }

        // Handle 500 errors (server issues)
        if (status >= 500) {
          return "Server error. Please try again in a moment.";
        }

        // For any other HTTP error
        return "Incorrect OTP code. Please try again.";
      }

      // Fallback for any other error
      return "Incorrect OTP code. Please try again.";
    } catch (e) {
      console.log(e);
      // If error parsing fails, assume it's OTP related
      return "Incorrect OTP code. Please try again.";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = otp.join("");

    if (otpCode.length !== 6) {
      setError("Please enter the complete 6-digit code");
      return;
    }

    if (!email) {
      setError("Email not found. Please go back to login.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      console.log("Verifying OTP for:", email);

      const response: ApiResponse = await api.post("/api/v1/verify-otp", {
        email: email,
        otp_code: otpCode,
      });

      console.log("OTP verification successful");

      if (response.success && response.data) {
        const { user, tokens } = response.data;

        // Set authentication cookies using the new system (primary)
        Cookies.set("accessToken", tokens.access, {
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
        });

        Cookies.set("refreshToken", tokens.refresh, {
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
        });

        // Keep backward compatibility token for any legacy code
        Cookies.set("token", tokens.access, {
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
        });

        // Optional: Set user cookie for backward compatibility
        Cookies.set("user", JSON.stringify(user), {
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/",
        });

        // Refresh the auth context to get user data from token
        refreshUser();

        // Show success message
        const successMessage =
          response.data.message || response.message || "Login successful!";
        toast.success(successMessage);

        // Redirect to admin dashboard (same as OAuth)
        router.push("/");
      } else {
        setError("Incorrect OTP code. Please try again.");
      }
    } catch (error: unknown) {
      // Get simple, user-friendly error message
      const userFriendlyError = getUserFriendlyError(error);
      setError(userFriendlyError);

      // Clear the OTP fields for retry
      setOtp(["", "", "", "", "", ""]);
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!email) {
      setError("Email not found. Please go back to login.");
      return;
    }

    setIsResending(true);
    setError("");

    try {
      // Call the backend login endpoint again to resend OTP
      await api.post("/api/v1/login", {
        email: email,
        password: "resend_request",
      });

      // Reset timer and state
      setTimeLeft(300);
      setCanResend(false);
      setOtp(["", "", "", "", "", ""]);
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);

      toast.success("New verification code sent!");
    } catch (error: unknown) {
      console.log(error);
      setError("Unable to send new code. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  const handleBackToLogin = () => {
    router.push("/login");
  };

  return (
    <div className="space-y-6">
      {/* Email Display */}
      <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
        <Mail className="h-4 w-4 text-blue-600" />
        <span>
          Code sent to: <strong>{email}</strong>
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* OTP Input Fields */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Enter 6-digit verification code
          </label>
          <div className="flex justify-center space-x-3">
            {otp.map((digit, index) => (
              <Input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className={`w-12 h-12 text-center text-lg font-semibold border-2 focus:border-blue-500 transition-colors ${
                  error ? "border-red-300 focus:border-red-500" : ""
                }`}
                disabled={isLoading}
              />
            ))}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-start gap-2 text-red-600 text-sm bg-red-50 p-4 rounded-lg border border-red-200">
            <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span className="flex-1">{error}</span>
          </div>
        )}

        {/* Timer */}
        <div className="text-center text-sm text-gray-600">
          {timeLeft > 0 ? (
            <span>
              Code expires in:{" "}
              <strong className="text-blue-600">{formatTime(timeLeft)}</strong>
            </span>
          ) : (
            <span className="text-red-600 font-medium">
              Code has expired - request a new one below
            </span>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400"
          disabled={isLoading || otp.join("").length !== 6 || timeLeft <= 0}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              Verifying...
            </span>
          ) : (
            "Verify & Sign In"
          )}
        </Button>
      </form>

      {/* Resend Code */}
      <div className="text-center space-y-3">
        <p className="text-sm text-gray-600">{"Didn't receive the code?"}</p>
        <Button
          type="button"
          variant="outline"
          onClick={handleResendCode}
          disabled={!canResend || isResending}
          className="w-full"
        >
          {isResending ? (
            <span className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4 animate-spin" />
              Sending...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4" />
              {canResend ? "Send new code" : "Available after expiry"}
            </span>
          )}
        </Button>
      </div>

      {/* Back to Login */}
      <div className="text-center">
        <Button
          type="button"
          variant="ghost"
          onClick={handleBackToLogin}
          className="text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Login
        </Button>
      </div>
    </div>
  );
}
