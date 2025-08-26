"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartTooltip,
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";

type AgeData = {
  ageGroup: string;
  donors: number;
  avgDonation: number;
};

type FrequencyData = {
  name: string;
  value: number;
  count: number;
};

type GeographicData = {
  state: string;
  donors: number;
  percentage: number;
};

type DonorDemographicsProps = {
  ageData: AgeData[];
  frequencyData: FrequencyData[];
  geographicData: GeographicData[];
};

export function DonorDemographics({
  frequencyData,
  geographicData,
}: DonorDemographicsProps) {
  const COLORS = [
    "hsl(186, 100%, 45%)", // Cyan - primary brand color
    "hsl(25, 95%, 53%)", // Orange - secondary brand color
    "hsl(220, 13%, 69%)", // Neutral gray
    "hsl(210, 40%, 85%)", // Light blue-gray
  ];

  return (
    <div className="mb-6">
      <div className="mb-4">
        <h2 className="font-sans text-xl font-semibold text-card-foreground">
          Donor Demographics
        </h2>
        <p className="font-serif text-muted-foreground">
          Comprehensive overview of your donor base composition
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Age Distribution */}
        {/* <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-sans text-lg">Age Distribution</CardTitle>
          <CardDescription className="font-serif">Donor count by age group</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              donors: {
                label: "Number of Donors",
                color: "hsl(var(--chart-1))",
              },
            }}
            className="h-[250px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={ageData}
                margin={{ top: 20, right: 15, left: 60, bottom: 40 }}
                maxBarSize={35}
                categoryGap={6}
              >
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="ageGroup"
                  className="text-xs fill-muted-foreground"
                  tick={{ fontSize: 11 }}
                  height={30}
                  interval={0}
                />
                <YAxis
                  className="text-xs fill-muted-foreground"
                  tick={{ fontSize: 11 }}
                  width={50}
                  tickFormatter={(value) => value.toLocaleString()}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="donors" fill="var(--color-donors)" radius={[4, 4, 0, 0]} maxBarSize={35} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card> */}

        {/* Donation Frequency */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-sans text-lg">
              Donation Frequency
            </CardTitle>
            <CardDescription className="font-serif">
              How often donors contribute
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            {/* Centered Pie Chart */}
            <div className="h-[220px] w-full flex justify-center">
              <ResponsiveContainer width="60%" height="100%">
                <PieChart>
                    <Pie
                    data={frequencyData}
                    cx="50%"
                    cy="50%"
                    innerRadius="30%"
                    outerRadius="80%"
                    paddingAngle={2}
                    dataKey="value"
                    >
                    {frequencyData.map((entry, index) => (
                      <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                    </Pie>
                  <ChartTooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-background border border-border rounded-lg p-2 shadow-md">
                            <p className="font-serif text-sm">{data.name}</p>
                            <p className="font-sans text-sm font-medium">
                              {data.value}% ({data.count} donors)
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend underneath */}
            <div className="mt-6 w-full space-y-3">
              {frequencyData.map((item, index) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-sm px-4"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></div>
                    <span className="font-serif">{item.name}</span>
                  </div>
                  <span className="font-sans font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Geographic Distribution */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-sans text-lg">
              Geographic Distribution
            </CardTitle>
            <CardDescription className="font-serif">
              Top donor locations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {geographicData.map((item, index) => (
              <div key={item.state} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-serif">{item.state}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-sans font-medium">{item.donors}</span>
                    <Badge variant="secondary" className="text-xs">
                      {item.percentage}%
                    </Badge>
                  </div>
                </div>
                <div className="h-2 bg-muted rounded-full">
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: COLORS[index % COLORS.length],
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Average Donation by Age */}
        {/* <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-sans text-lg">Avg. Donation by Age</CardTitle>
          <CardDescription className="font-serif">Donation amounts across age groups</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              avgDonation: {
                label: "Average Donation ($)",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[250px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={ageData}
                margin={{ top: 20, right: 15, left: 60, bottom: 40 }}
                maxBarSize={35}
                categoryGap={6}
              >
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="ageGroup"
                  className="text-xs fill-muted-foreground"
                  tick={{ fontSize: 11 }}
                  height={30}
                  interval={0}
                />
                <YAxis
                  className="text-xs fill-muted-foreground"
                  tick={{ fontSize: 11 }}
                  width={50}
                  tickFormatter={(value) => `$${value}`}
                />
                <ChartTooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-background border border-border rounded-lg p-2 shadow-md">
                          <p className="font-serif text-sm">{label}</p>
                          <p className="font-sans text-sm font-medium">Avg: ${payload[0].value}</p>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Bar dataKey="avgDonation" fill="var(--color-avgDonation)" radius={[4, 4, 0, 0]} maxBarSize={35} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card> */}
      </div>
    </div>
  );
}
