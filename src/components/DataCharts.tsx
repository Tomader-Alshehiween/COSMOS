"use client";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
  Tooltip,
  Legend,
} from "recharts";

const monthly = [
  { month: "Jan", citations: 4, downloads: 200 },
  { month: "Feb", citations: 6, downloads: 250 },
  { month: "Mar", citations: 9, downloads: 280 },
  { month: "Apr", citations: 7, downloads: 320 },
  { month: "May", citations: 10, downloads: 410 },
  { month: "Jun", citations: 13, downloads: 460 },
];

const config: ChartConfig = {
  citations: { label: "Citations", color: "#0EA5E9" }, // sky
  downloads: { label: "Downloads", color: "#22C55E" }, // green
};

export default function DataCharts() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Line chart */}
      <ChartContainer config={config} className="rounded-md border bg-white p-2">
        <LineChart data={monthly} margin={{ top: 10, right: 16, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="4 4" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip content={<ChartTooltipContent />} />
          <Legend content={<ChartLegendContent />} />
          <Line
            type="monotone"
            dataKey="citations"
            stroke="var(--color-citations)"
            strokeWidth={2}
            dot={{ r: 2 }}
          />
          <Line
            type="monotone"
            dataKey="downloads"
            stroke="var(--color-downloads)"
            strokeWidth={2}
            dot={{ r: 2 }}
          />
        </LineChart>
      </ChartContainer>

      {/* Bar chart */}
      <ChartContainer config={config} className="rounded-md border bg-white p-2">
        <BarChart data={monthly} margin={{ top: 10, right: 16, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="4 4" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip content={<ChartTooltipContent />} />
          <Legend content={<ChartLegendContent />} />
          <Bar dataKey="citations" fill="var(--color-citations)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="downloads" fill="var(--color-downloads)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
