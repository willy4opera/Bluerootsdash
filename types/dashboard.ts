// /types/dashboard.ts

// Sub-types
export interface AgeData {
  ageGroup: string;
  donors: number;
  avgDonation: number;
}

export interface FrequencyData {
  name: string;
  value: number;
  count: number;
}

export interface GeographicData {
  state: string;
  donors: number;
  percentage: number;
}

export interface FundraisingData {
  period: string;
  amount: number;
  goal: number;
}

export interface StateData {
  state: string;
  amount: number;
  percentage: number;
}

export interface TopDonor {
  name: string;
  amount: number;
  donations: number;
  type: "recurring" | "one-time";
}

export interface SourceData {
  source: string;
  donations: number;
  amount: number;
  change: number;
  trend: "up" | "down";
}

export interface CampaignDetail{
  id: number;
  title: string;
}


// Main type
export interface DataType {
  ageData: AgeData[];
  frequencyData: FrequencyData[];
  geographicData: GeographicData[];
  campaigns: CampaignDetail[];
  selectedCampaign: string;
  dateRange: string;
  emailCampaignPercentage: number;
  socialMediaPercentage: number;
  directWebsitePercentage: number;
  eventsPercentage: number;
  emailOpenRate: number;
  smsEngagement: number;
  socialMediaCtr: number;
  totalFundsRaised: number;
  totalFundsRaisedIncreaseFromLastMonth: number;
  donationGrowthRate: number;
  averageDonation: number;
  averageDonationIncreaseFromLastMonth: number;
  activeDonors: number;
  recurringDonorsPercentage: number;
  topDonors: TopDonor[];
  stateData: StateData[];
  totalStates: number;
  fundraisingData: FundraisingData[];
  sourceData: SourceData[];
}

export interface DashboardAPIResponse {
  data: DataType;
  success: boolean;
  message: string;
}

export type DashboardData = {
  campaigns: CampaignDetail[];
  selectedCampaign: string;
  dateRange: string;
  donationsBySource: {
    emailCampaignPercentage: number;
    socialMediaPercentage: number;
    directWebsitePercentage: number;
    eventsPercentage: number;
  };
  engagementMetrics: {
    emailOpenRate: number;
    smsEngagement: number;
    socialMediaCtr: number;
  };
  keyMetrics: {
    totalFundsRaised: number;
    totalFundsRaisedIncreaseFromLastMonth: number;
    donationGrowthRate: number;
    averageDonation: number;
    averageDonationIncreaseFromLastMonth: number;
    activeDonors: number;
    recurringDonorsPercentage: number;
  };
  topDonors: Array<{
    name: string;
    amount: number;
    donations: number;
    type: "recurring" | "one-time";
  }>;
  stateData: Array<{
    state: string;
    amount: number;
    percentage: number;
  }>;
  totalStates: number;
  fundraisingData: Array<{
    period: string;
    amount: number;
    goal: number;
  }>;
  geographicData: Array<{
    state: string;
    donors: number;
    percentage: number;
  }>;
  frequencyData: Array<{
    name: string;
    value: number;
    count: number;
  }>;
  ageData: Array<{
    ageGroup: string;
    donors: number;
    avgDonation: number;
  }>;
  sourceData: Array<{
    source: string;
    donations: number;
    amount: number;
    change: number;
    trend: "up" | "down";
  }>;
};
