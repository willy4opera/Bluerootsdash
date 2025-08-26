"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

type EngagementMetric = {
  label: string
  percentage: number
  color: string
}

interface EngagementAnalyticsProps {
  metrics: {
    emailOpenRate: number
    smsEngagement: number
    socialMediaCtr: number
  }
  loading?: boolean
  error?: string | null
}

export default function EngagementAnalytics({ metrics, loading, error }: EngagementAnalyticsProps) {
  const mapped: EngagementMetric[] = [
    { label: "Email Open Rate", percentage: metrics.emailOpenRate ?? 0, color: "bg-primary" },
    { label: "SMS Engagement", percentage: metrics.smsEngagement ?? 0, color: "bg-secondary" },
    { label: "Social Media CTR", percentage: metrics.socialMediaCtr ?? 0, color: "bg-chart-3" },
  ]

  if (loading) return <p className="text-sm text-gray-500">Loading...</p>
  if (error) return <p className="text-sm text-red-500">Error: {error}</p>

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-sans text-lg">Engagement Analytics</CardTitle>
        <CardDescription className="font-serif">Campaign outreach performance</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : (
          mapped.map((metric: EngagementMetric, i: number) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-serif">{metric.label}</span>
                <span className="font-sans font-medium">{metric.percentage}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full">
                <div
                  className={`h-2 rounded-full ${metric.color}`}
                  style={{ width: `${metric.percentage}%` }}
                ></div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
