"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type StateData = {
  state: string
  amount: number
  percentage: number
}

export function GeographicBreakdown({ stateData, totalStates }: { stateData: StateData[]; totalStates: number }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-sans text-lg">Geographic Breakdown</CardTitle>
        <CardDescription className="font-serif">Donations by state/region</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {stateData.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor: `hsl(var(--chart-${(index % 5) + 1}))`,
                    }}
                  ></div>
                  <span className="font-serif text-sm font-medium">{item.state}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-sans text-sm font-medium">${item.amount.toLocaleString()}</span>
                <Badge variant="outline" className="text-xs">
                  {item.percentage}%
                </Badge>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex justify-between text-sm">
            <span className="font-serif font-medium">Total Geographic Coverage</span>
            <span className="font-sans font-bold">{totalStates} States</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
