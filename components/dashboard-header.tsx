"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { CampaignDetail } from "@/types/dashboard";


interface DashboardHeaderProps {
  campaigns: CampaignDetail[];
  dateRange: string;
  selectedCampaign: string;
  onCampaignChange: (campaign: string) => void;
  onDateRangeChange: (range: string) => void;
}

export default function DashboardHeader({
  campaigns,
  selectedCampaign,
  dateRange,
  onCampaignChange,
  onDateRangeChange,
}: DashboardHeaderProps) {
  campaigns = [{ id: 0, title: "All Campaigns" }, ...campaigns]
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Title + Description */}
          <div>
            <h1 className="font-sans text-2xl font-bold text-card-foreground md:text-3xl">
              Campaign Fundraising Dashboard
            </h1>
            <p className="font-serif text-muted-foreground">
              Monitor and analyze your campaign&apos;s fundraising performance
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            {/* Campaign Selector */}
            <Select value={selectedCampaign} onValueChange={onCampaignChange}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="All Campaigns" />
              </SelectTrigger>
              <SelectContent>
                {campaigns.map((campaign) => (
                  <SelectItem key={campaign.id} value={campaign.id.toString()}>
                    {campaign.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Date Range Selector */}
            <Select value={dateRange} onValueChange={onDateRangeChange}>
              <SelectTrigger className="w-full sm:w-[140px]">
                <SelectValue placeholder="Last 7 days" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>

            {/* Export Button */}
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
