
'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';

const chartConfig = {
  healthScore: {
    label: 'Health Score',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

interface BioSignalChartProps {
  data: { date: string; healthScore: number }[];
}

export default function BioSignalChart({ data }: BioSignalChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Historical Health Score</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64">
          <LineChart data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis domain={[80, 100]} hide />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line dataKey="healthScore" type="monotone" stroke="var(--color-healthScore)" strokeWidth={2} dot={true} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
