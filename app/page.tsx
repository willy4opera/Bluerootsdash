"use client";

import React from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { FundraisingChart } from "@/components/fundraising-chart";
import { GeographicBreakdown } from "@/components/geographic-breakdown";
import { DonationSourceTable } from "@/components/donation-source-table";
import { TopDonorsTable } from "@/components/top-donors-table";
import { DonorDemographics } from "@/components/donor-demographics";
import DonationsBySource from "@/components/donation-by-source";
import EngagementAnalytics from "@/components/engagement-analytics";
import KeyMetrics from "@/components/key-metrics";
import DashboardHeader from "@/components/dashboard-header";
import { DashboardData } from "@/types/dashboard";
import { fetchDashboardData } from "@/services/dashboard";

export default function Dashboard() {
  const router = useRouter();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [dateRange, setDateRange] = useState("7d"); // Initialize with default value to prevent empty API calls
  const [selectedCampaign, setSelectedCampaign] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isMobile, setIsMobile] = React.useState(false);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );

  // Handle authentication redirect
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login");
      return;
    }
  }, [isAuthenticated, authLoading, router]);

  useEffect(() => {
    // Only load data if authenticated
    if (!isAuthenticated || authLoading) return;

    async function loadData() {
      try {
        // Use the current dateRange value directly - no need to set it again since we initialize with "7d"
        const data = await fetchDashboardData(dateRange, selectedCampaign);
        
        setDashboardData({
          campaigns: data.campaigns,
          selectedCampaign: data.selectedCampaign,
          dateRange: data.dateRange,
          donationsBySource: {
            emailCampaignPercentage: data.emailCampaignPercentage,
            socialMediaPercentage: data.socialMediaPercentage,
            directWebsitePercentage: data.directWebsitePercentage,
            eventsPercentage: data.eventsPercentage,
          },
          engagementMetrics: {
            emailOpenRate: data.emailOpenRate,
            smsEngagement: data.smsEngagement,
            socialMediaCtr: data.socialMediaCtr,
          },
          keyMetrics: {
            totalFundsRaised: data.totalFundsRaised,
            totalFundsRaisedIncreaseFromLastMonth:
              data.totalFundsRaisedIncreaseFromLastMonth,
            donationGrowthRate: data.donationGrowthRate,
            averageDonation: data.averageDonation,
            averageDonationIncreaseFromLastMonth:
              data.averageDonationIncreaseFromLastMonth,
            activeDonors: data.activeDonors,
            recurringDonorsPercentage: data.recurringDonorsPercentage,
          },
          topDonors: data.topDonors,
          stateData: data.stateData,
          totalStates: data.totalStates,
          fundraisingData: data.fundraisingData,
          geographicData: data.geographicData,
          frequencyData: data.frequencyData,
          ageData: data.ageData,
          sourceData: data.sourceData,
        });
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Unknown error");
        }
      } finally {
        setLoading(false);
      }
    }

    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    loadData();

    return () => window.removeEventListener("resize", checkMobile);
  }, [dateRange, selectedCampaign, isAuthenticated, authLoading]);

  // Show nothing while auth is loading or user is not authenticated
  if (authLoading || !isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background overflow-hidden">
        {/* Header */}
        <DashboardHeader
          campaigns={[]}
          selectedCampaign={selectedCampaign}
          dateRange={dateRange}
          onCampaignChange={(campaign) => {
            setSelectedCampaign(campaign);
          }}
          onDateRangeChange={(range) => {
            setDateRange(range);
          }}
        />
        <KeyMetrics loading={loading} />
        <div className="mb-6 grid gap-6 lg:grid-cols-3 mx-4">
          {isMobile ? (
            <FundraisingChart isMobile={isMobile} />
          ) : (
            <div className="lg:col-span-2">
              <FundraisingChart isMobile={isMobile} loading={loading} />
            </div>
          )}
          <div>
            <DonationsBySource loading={loading} />
          </div>
        </div>
      </div>
    );
  }
  if (error) return <p className="text-red-500">Error: {error}</p>;
  if (!dashboardData) return null;

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Header */}
      <DashboardHeader
        campaigns={dashboardData.campaigns}
        selectedCampaign={selectedCampaign}
        dateRange={dateRange}
        onCampaignChange={(campaign) => {
          setSelectedCampaign(campaign);
        }}
        onDateRangeChange={(range) => {
          setDateRange(range);
        }}
      />

      <main className="container mx-auto px-4 py-6">
        {/* Key Metrics */}
        <KeyMetrics metrics={dashboardData.keyMetrics} />

        {/* Charts Section */}
        <div className="mb-6 grid gap-6 lg:grid-cols-3">
          {isMobile ? (
            <FundraisingChart
              data={dashboardData.fundraisingData}
              isMobile={isMobile}
            />
          ) : (
            <div className="lg:col-span-2">
              <FundraisingChart
                data={dashboardData.fundraisingData}
                isMobile={isMobile}
              />
            </div>
          )}
          <div>
            <DonationsBySource donations={dashboardData.donationsBySource} />
          </div>
        </div>

        {/* Analytics Section */}
        <div className="mb-6 grid gap-6 lg:grid-cols-2">
          <GeographicBreakdown
            stateData={dashboardData.stateData}
            totalStates={dashboardData.totalStates}
          />
          <EngagementAnalytics metrics={dashboardData.engagementMetrics} />
        </div>

        {/* Donor Demographics Section */}
        <DonorDemographics
          ageData={dashboardData.ageData}
          frequencyData={dashboardData.frequencyData}
          geographicData={dashboardData.geographicData}
        />
        {/* Tables Section */}
        <div className="grid gap-6 lg:grid-cols-2">
          <DonationSourceTable sourceData={dashboardData.sourceData} />
          <TopDonorsTable topDonors={dashboardData.topDonors} />
        </div>
      </main>
    </div>
  );
}
