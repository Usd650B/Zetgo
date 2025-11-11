"use client"

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { DashboardHeader } from "@/components/dashboard-header"

const chartData = [
  { month: "January", bookings: 186 },
  { month: "February", bookings: 305 },
  { month: "March", bookings: 237 },
  { month: "April", bookings: 73 },
  { month: "May", bookings: 209 },
  { month: "June", bookings: 214 },
]

const chartConfig = {
  bookings: {
    label: "Bookings",
    color: "hsl(var(--primary))",
  },
}

export default function AnalyticsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <DashboardHeader title="Analytics" />
            <Card>
                <CardHeader>
                <CardTitle>Bookings - Last 6 Months</CardTitle>
                <CardDescription>January - June 2024</CardDescription>
                </CardHeader>
                <CardContent>
                <ChartContainer config={chartConfig}>
                    <BarChart accessibilityLayer data={chartData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => value.slice(0, 3)}
                    />
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="dot" />}
                    />
                    <Bar dataKey="bookings" fill="var(--color-bookings)" radius={4} />
                    </BarChart>
                </ChartContainer>
                </CardContent>
            </Card>
        </main>
    </div>
  )
}
