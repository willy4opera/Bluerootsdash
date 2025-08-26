"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown } from "lucide-react"

type SourceItem = {
  source: string
  donations: number
  amount: number
  change: number
  trend: "up" | "down"
}

type DonationSourceTableProps = {
  sourceData: SourceItem[]
}

export function DonationSourceTable({ sourceData }: DonationSourceTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-sans text-lg">Donation Source Tracking</CardTitle>
        <CardDescription className="font-serif">Performance by acquisition channel</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Table Header */}
          <div className="grid grid-cols-4 gap-4 text-sm font-medium text-muted-foreground border-b border-border pb-2">
            <span className="font-serif">Source</span>
            <span className="font-serif text-center">Donations</span>
            <span className="font-serif text-center">Amount</span>
            <span className="font-serif text-center">Change</span>
          </div>

          {/* Table Rows */}
          {sourceData.map((item, index) => (
            <div key={index} className="grid grid-cols-4 gap-4 items-center text-sm">
              <span className="font-serif font-medium">{item.source}</span>
              <span className="font-sans text-center">{item.donations}</span>
              <span className="font-sans text-center">${item.amount.toLocaleString()}</span>
              <div className="flex items-center justify-center gap-1">
                {item.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-secondary" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-destructive" />
                )}
                <Badge variant={item.trend === "up" ? "secondary" : "destructive"} className="text-xs">
                  {item.change > 0 ? "+" : ""}
                  {item.change}%
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
