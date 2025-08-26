import { Suspense } from "react";
import LoginForm from "@/components/login-form";
import SearchParamsHandler from "./search-params-handler";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4 sm:px-6 lg:px-8">
      <Suspense fallback={null}>
        <SearchParamsHandler />
      </Suspense>

      <div className="w-full max-w-lg space-y-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-gray-900">
            DASHBOARD
          </h2>
          {/* Uncomment if you want a signup link */}
          {/* <p className="mt-2 text-sm text-gray-600">
            Or{" "}
            <a
              href="/signup"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              create a new account
            </a>
          </p> */}
        </div>

        {/* Card */}
        <div className="rounded-2xl bg-white py-8 px-6 shadow-xl ring-1 ring-gray-200 sm:px-10">
          <LoginForm mode="signin" />
        </div>
      </div>
    </div>
  );
}