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

// Transform data to better show the relationship between actual and goal
type TransformedData = {
  period: string;
  actual: number;
  remaining: number;
  goal: number;
  progressPercentage: number;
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
    ? { top: 16, right: 5, left: 20, bottom: 16 }
    : { top: 30, right: 50, left: 70, bottom: 30 };
  const barSize = isMobile ? 24 : 40;
  const barGap = isMobile ? 4 : 10;
  const axisFontSize = isMobile ? 10 : 12;

  // Transform data to show stacked bars (actual + remaining to reach goal)
  const transformedData: TransformedData[] = data ? data.map(item => {
    const actual = item.amount;
    const goal = item.goal;
    const remaining = Math.max(0, goal - actual);
    const progressPercentage = goal > 0 ? (actual / goal) * 100 : 0;
    
    return {
      period: item.period,
      actual,
      remaining,
      goal,
      progressPercentage
    };
  }) : [];

  // Smart Y-axis formatter based on goal values
  const formatYAxis = (value: number) => {
    if (!data || data.length === 0) return `$${value}`;
    
    const maxGoal = Math.max(...data.map(d => d.goal));
    
    if (maxGoal >= 1000) {
      return `$${(value / 1000).toFixed(0)}k`;
    } else if (maxGoal >= 100) {
      return `$${Math.round(value)}`;
    } else {
      return `$${value.toFixed(1)}`;
    }
  };

  if (loading) return <FundraisingChartSkeleton isMobile={isMobile} />
  
  // Handle no data case
  if (!data || data.length === 0) {
    return (
      <Card className="overflow-hidden p-4 sm:p-6 w-full">
        <CardHeader className="p-0 mb-2 sm:mb-4">
          <CardTitle className="font-sans text-base sm:text-lg">
            Fundraising Performance
          </CardTitle>
          <CardDescription className="font-serif text-xs sm:text-sm">
            No fundraising data available for the selected period
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-hidden p-0">
          <div className="h-[200px] sm:h-[300px] flex items-center justify-center text-muted-foreground">
            No data to display
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden p-4 sm:p-6 w-full">
      <CardHeader className="p-0 mb-2 sm:mb-4">
        <CardTitle className="font-sans text-base sm:text-lg">
          Fundraising Performance
        </CardTitle>
        <CardDescription className="font-serif text-xs sm:text-sm">
          Progress toward goals - green shows actual raised, gray shows remaining
        </CardDescription>
      </CardHeader>
      <CardContent className="overflow-hidden p-0">
        <ChartContainer
          config={{
            actual: {
              label: "Amount Raised",
              color: "hsl(var(--chart-1))",
            },
            remaining: {
              label: "Remaining Goal",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[200px] sm:h-[300px] overflow-hidden"
        >
          <div className="w-full h-full overflow-hidden">
            <ResponsiveContainer
              width="100%"
              height="100%"
            >
              <BarChart
                data={transformedData}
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
                  tickFormatter={formatYAxis}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                  tickLine={{ stroke: "hsl(var(--border))" }}
                  width={isMobile ? 45 : 70}
                />
                <ChartTooltip
                  content={<ChartTooltipContent />}
                />
                {/* Stacked bars: actual amount first (bottom), then remaining */}
                <Bar
                  dataKey="actual"
                  stackId="progress"
                  fill="var(--color-actual)"
                  name="Amount Raised"
                  radius={[0, 0, 0, 0]}
                />
                <Bar
                  dataKey="remaining"
                  stackId="progress"
                  fill="var(--color-remaining)"
                  name="Remaining Goal"
                  radius={[4, 4, 0, 0]}
                  fillOpacity={0.4}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartContainer>
        
        {/* Progress indicators below chart */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {transformedData.map((item, idx) => (
            <div key={idx} className="text-center">
              <div className="font-medium text-muted-foreground">{item.period}</div>
              <div className="font-bold text-foreground">{item.progressPercentage.toFixed(1)}%</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
