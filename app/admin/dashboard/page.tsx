"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboardRedirect() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to root dashboard
    router.replace("/");
  }, [router]);

  return null;
}
