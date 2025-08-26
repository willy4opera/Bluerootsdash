"use client";

import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Skeleton } from "./ui/skeleton";

type FundraisingData = {
  period: string;
  amount: number;
  goal: number;
};

// 👉 Skeleton version
function FundraisingChartSkeleton({ isMobile }: { isMobile: boolean }) {
  return (
    <Card className="overflow-hidden p-4 sm:p-6 w-full">
      <CardHeader className="p-0 mb-2 sm:mb-4">
        <Skeleton className="h-5 w-48 mb-2" />
        <Skeleton className="h-3 w-64" />
      </CardHeader>
      <CardContent className="p-0">
        <div className={`h-[200px] sm:h-[300px] w-full flex items-end gap-2`}>
          {/* Fake bar placeholders */}
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton
              key={i}
              className={`flex-1 rounded-t-md ${
                isMobile ? "h-[60px]" : "h-[120px]"
              }`}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function FundraisingChart({ data, isMobile, loading }: { isMobile: boolean, data?: FundraisingData[], loading?: boolean }) {
  // Responsive chart settings
  const chartHeight = isMobile ? 200 : 300;
  const chartMargin = isMobile
    ? { top: 16, right: 5, left: 8, bottom: 16 }
    : { top: 30, right: 50, left: 70, bottom: 30 };
  const barSize = isMobile ? 24 : 40;
  const barGap = isMobile ? 4 : 10;
  const axisFontSize = isMobile ? 10 : 12;

  if (loading) return <FundraisingChartSkeleton isMobile={isMobile} />

  return (
    <Card className="overflow-hidden p-4 sm:p-6 w-full">
      <CardHeader className="p-0 mb-2 sm:mb-4">
        <CardTitle className="font-sans text-base sm:text-lg">
          Fundraising Performance
        </CardTitle>
        <CardDescription className="font-serif text-xs sm:text-sm">
          Key fundraising intervals - Weeks 3, 6, and 9 of Q4 2024
        </CardDescription>
      </CardHeader>
      <CardContent className="overflow-hidden p-0">
        <ChartContainer
          config={{
            amount: {
              label: "Actual Fundraising",
              color: "hsl(var(--chart-1))",
            },
            goal: {
              label: "Fundraising Goal",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[200px] sm:h-[300px] overflow-hidden"
        >
          <div className="w-full h-full overflow-hidden">
            <ResponsiveContainer
              width={isMobile ? "70%" : "100%"}
              height="100%"
            >
              <BarChart
                data={data}
                margin={chartMargin}
                height={chartHeight}
                barGap={barGap}
                barSize={barSize}
              >
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="period"
                  className="fill-muted-foreground"
                  tick={{ fontSize: axisFontSize }}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                  tickLine={{ stroke: "hsl(var(--border))" }}
                  height={isMobile ? 24 : 32}
                />
                <YAxis
                  className="fill-muted-foreground"
                  tick={{ fontSize: axisFontSize }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                  tickLine={{ stroke: "hsl(var(--border))" }}
                  width={isMobile ? 32 : 40}
                />
                <ChartTooltip
                  content={<ChartTooltipContent />}
                  formatter={(value: number) => [
                    `$${value.toLocaleString()}`,
                    "",
                  ]}
                />
                <Bar
                  dataKey="amount"
                  fill="var(--color-amount)"
                  name="Actual Fundraising"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="goal"
                  fill="var(--color-goal)"
                  name="Fundraising Goal"
                  radius={[4, 4, 0, 0]}
                  fillOpacity={0.7}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
