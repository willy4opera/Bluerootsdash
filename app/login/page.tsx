import { Suspense } from "react";
import LoginForm from "@/components/login-form";
import SearchParamsHandler from "./search-params-handler";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-8 md:py-12">
      <Suspense fallback={null}>
        <SearchParamsHandler />
      </Suspense>

      <div className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl space-y-4 sm:space-y-6 md:space-y-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 mb-2">
            DASHBOARD
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 hidden sm:block">
            Access your fundraising analytics and campaign insights
          </p>
        </div>

        {/* Card - Responsive padding and sizing with proper scrolling */}
        <div className="rounded-xl sm:rounded-2xl bg-white py-4 sm:py-6 md:py-8 px-4 sm:px-6 md:px-8 lg:px-10 shadow-lg sm:shadow-xl ring-1 ring-gray-200 max-h-[90vh] overflow-y-auto">
          <LoginForm mode="signin" />
        </div>
      </div>
    </div>
  );
}
