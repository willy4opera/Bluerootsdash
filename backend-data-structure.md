        # Backend Data Structure

This document outlines the JSON data structure required from the backend to replace static data in the frontend.

## Key Metrics
```json
{
  "totalFundsRaised": "number",
  "donationGrowthRate": "number",
  "averageDonation": "number",
  "activeDonors": "number",
  "recurringDonorsPercentage": "number"
}
```

## Fundraising Performance
```json
[
  {
    "period": "string",
    "amount": "number",
    "goal": "number"
  }
]
```

## Geographic Breakdown
```json
[
  {
    "state": "string",
    "amount": "number",
    "percentage": "number"
  }
]
```

## Donation Sources
```json
[
  {
    "source": "string",
    "donations": "number",
    "amount": "number",
    "change": "number",
    "trend": "string"
  }
]
```

## Top Donors
```json
[
  {
    "name": "string",
    "amount": "number",
    "donations": "number",
    "type": "string"
  }
]
```

## Donor Demographics
```json
{
  "ageDistribution": [
    {
      "ageGroup": "string",
      "donors": "number",
      "avgDonation": "number"
    }
  ],
  "donationFrequency": [
    {
      "name": "string",
      "value": "number",
      "count": "number"
    }
  ],
  "geographicDistribution": [
    {
      "state": "string",
      "donors": "number",
      "percentage": "number"
    }
  ]
}
```

## Engagement Analytics
```json
{
  "emailOpenRate": "number",
  "smsEngagement": "number",
  "socialMediaCTR": "number"
}