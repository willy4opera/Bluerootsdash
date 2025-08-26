"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import toast from "react-hot-toast";

export default function SearchParamsHandler() {
  const searchParams = useSearchParams();

  useEffect(() => {
    // Check for OAuth error parameters
    const error = searchParams.get("error");
    const provider = searchParams.get("provider");
    const message = searchParams.get("message");

    if (error && provider) {
      let errorMessage = "Authentication failed. Please try again.";
      
      switch (error) {
        case "oauth_cancelled":
          errorMessage = `${provider.charAt(0).toUpperCase() + provider.slice(1)} authentication was cancelled.`;
          break;
        case "oauth_failed":
          errorMessage = message || `${provider.charAt(0).toUpperCase() + provider.slice(1)} authentication failed.`;
          break;
        case "account_required":
          errorMessage = message || "Please create an account first.";
          break;
        case "account_not_approved":
          errorMessage = message || "Your account is not yet approved.";
          break;
        case "account_not_verified":
          errorMessage = message || "Please verify your email first.";
          break;
        case "account_deleted":
          errorMessage = message || "This account has been deleted.";
          break;
        default:
          errorMessage = message || errorMessage;
      }

      toast.error(errorMessage, {
        duration: 6000,
        id: "oauth-error", // Prevent duplicate toasts
      });

      // Clean up URL parameters
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.delete("error");
        url.searchParams.delete("provider");
        url.searchParams.delete("message");
        
        const newUrl = url.pathname + (url.search || "");
        if (newUrl !== window.location.pathname + window.location.search) {
          window.history.replaceState({}, "", newUrl);
        }
      }
    }
  }, [searchParams]);

  return null; // This component doesn't render anything
}
