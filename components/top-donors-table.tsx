"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function TopDonorsTable({ topDonors }: { topDonors: { name: string; amount: number; donations: number; type: "recurring" | "one-time" }[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-sans text-lg">Top Donors</CardTitle>
        <CardDescription className="font-serif">Highest contributing supporters</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-4 text-sm font-medium text-muted-foreground border-b border-border pb-2">
            <span className="font-serif">Donor</span>
            <span className="font-serif text-center">Amount</span>
            <span className="font-serif text-center">Donations</span>
            <span className="font-serif text-center">Type</span>
          </div>

          {topDonors.map((donor, index) => (
            <div key={index} className="grid grid-cols-4 gap-4 items-center text-sm">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                    {donor.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="font-serif font-medium">{donor.name}</span>
              </div>

              <span className="font-sans text-center font-medium">
                ${donor.amount.toLocaleString()}
              </span>
              <span className="font-sans text-center">{donor.donations}</span>
              <div className="flex justify-center">
                <Badge
                  variant={donor.type === "recurring" ? "secondary" : "outline"}
                  className="text-xs"
                >
                  {donor.type === "recurring" ? "Recurring" : "One-time"}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
