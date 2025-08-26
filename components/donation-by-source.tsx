"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "./ui/skeleton"

type DonationSource = {
  label: string
  percentage: number
  color: string
}

interface DonationsBySourceProps {
  donations?: {
    emailCampaignPercentage: number
    socialMediaPercentage: number
    directWebsitePercentage: number
    eventsPercentage: number
  }
  loading?: boolean
  error?: string | null
}

function DonationsBySourceSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-5 w-44 mb-1" />
        <Skeleton className="h-3 w-56" />
      </CardHeader>
      <CardContent className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Skeleton className="h-3 w-3 rounded-full" />
              <Skeleton className="h-4 w-28" />
            </div>
            <Skeleton className="h-4 w-10" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}


export default function DonationsBySource({ donations, loading, error }: DonationsBySourceProps) {
  if (loading) return <DonationsBySourceSkeleton />
  
  const sources: DonationSource[] = [
    { label: "Email Campaigns", percentage: donations?.emailCampaignPercentage ?? 0, color: "bg-chart-1" },
    { label: "Social Media", percentage: donations?.socialMediaPercentage ?? 0, color: "bg-chart-2" },
    { label: "Direct Website", percentage: donations?.directWebsitePercentage ?? 0, color: "bg-chart-3" },
    { label: "Events", percentage: donations?.eventsPercentage ?? 0, color: "bg-chart-4" },
  ]

  if (error) return <p className="text-sm text-red-500">Error: {error}</p>

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-sans text-lg">Donations by Source</CardTitle>
        <CardDescription className="font-serif">Breakdown of donation channels</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : (
          sources.map((source: DonationSource, i: number) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`h-3 w-3 rounded-full ${source.color}`}></div>
                <span className="font-serif text-sm">{source.label}</span>
              </div>
              <span className="font-sans font-medium">{source.percentage}%</span>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}
