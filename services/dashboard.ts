// services/dashboard.ts
import Cookies from "js-cookie";
import type { DashboardAPIResponse, DataType } from "@/types/dashboard";
import { apiGet } from "@/utils/api";

export async function fetchDashboardData(
  dateRange: string,
  campaignName?: string
): Promise<DataType> {
  const userCookie = Cookies.get("user");
  const user = userCookie ? JSON.parse(userCookie) : null;

  const { data, success, message } = await apiGet<DashboardAPIResponse>(
    `api/v1/campaign-analytics/${user.email}?dateRange=${dateRange}${
      campaignName ? `&campaignId=${encodeURIComponent(campaignName)}` : ""
    }`
  );

  if (!success) {
    throw new Error(message || "Failed to fetch dashboard data");
  }

  return data; // just return the typed DataType
}
