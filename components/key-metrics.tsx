"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, Users } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

type KeyMetrics = {
  totalFundsRaised: number;
  totalFundsRaisedIncreaseFromLastMonth: number;
  donationGrowthRate: number;
  averageDonation: number;
  averageDonationIncreaseFromLastMonth: number;
  activeDonors: number;
  recurringDonorsPercentage: number;
};

interface KeyMetricsSectionProps {
  metrics?: KeyMetrics;
  loading?: boolean;
  error?: string | null;
}

function KeyMetricsSkeleton() {
  return (
    <div className="mb-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4 mt-4 px-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-4 rounded-full" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-8 w-24 mb-2" />
            <Skeleton className="h-3 w-32" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function formatPercentage(value: number): string {
  if (value >= 0) {
    return `+${value}%`;
  } else {
    return `${value}%`; // negative sign already included
  }
}

function formatCurrencyChange(value: number): string {
  if (value >= 0) {
    return `+$${value.toFixed(2)}`;
  } else {
    return `-$${Math.abs(value).toFixed(2)}`;
  }
}

export default function KeyMetricsSection({
  metrics,
  loading,
  error,
}: KeyMetricsSectionProps) {
  if (loading) return <KeyMetricsSkeleton />;
  if (error) return <p className="text-sm text-red-500">Error: {error}</p>;
  if (!metrics)
    return <p className="text-sm text-red-500">No key metrics available</p>;

  return (
    <div className="mb-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {/* Total Funds Raised */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="font-serif text-sm font-medium">
            Total Funds Raised
          </CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="font-sans text-2xl font-bold text-primary">
            ${metrics.totalFundsRaised.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground">
            <span className={`font-medium ${metrics.totalFundsRaisedIncreaseFromLastMonth >= 0 ? 'text-secondary' : 'text-red-500'}`}>
              {formatPercentage(metrics.totalFundsRaisedIncreaseFromLastMonth)}
            </span>{" "}
            from last month
          </p>
        </CardContent>
      </Card>

      {/* Donation Growth Rate */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="font-serif text-sm font-medium">
            Donation Growth Rate
          </CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className={`font-sans text-2xl font-bold ${metrics.donationGrowthRate >= 0 ? 'text-secondary' : 'text-red-500'}`}>
            {formatPercentage(metrics.donationGrowthRate)}
          </div>
          <p className="text-xs text-muted-foreground">
            Month-over-month growth
          </p>
        </CardContent>
      </Card>

      {/* Average Donation */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="font-serif text-sm font-medium">
            Average Donation
          </CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="font-sans text-2xl font-bold text-card-foreground">
            ${metrics.averageDonation.toFixed(2)}
          </div>
          <p className="text-xs text-muted-foreground">
            <span className={`font-medium ${metrics.averageDonationIncreaseFromLastMonth >= 0 ? 'text-secondary' : 'text-red-500'}`}>
              {formatCurrencyChange(metrics.averageDonationIncreaseFromLastMonth)}
            </span>{" "}
            from last month
          </p>
        </CardContent>
      </Card>

      {/* Active Donors */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="font-serif text-sm font-medium">
            Active Donors
          </CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="font-sans text-2xl font-bold text-card-foreground">
            {metrics.activeDonors.toLocaleString()}
          </div>
          <div className="flex gap-1 mt-1">
            <Badge variant="secondary" className="text-xs">
              {metrics.recurringDonorsPercentage}% Recurring
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
