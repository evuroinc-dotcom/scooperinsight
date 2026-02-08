
'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';
import type { GraphPoint } from '@/types/report';
import { format } from 'date-fns';

const chartConfig = {
  value: {
    label: 'Value',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

interface BioSignalChartProps {
  data: GraphPoint[];
  metric: string;
}

export default function BioSignalChart({ data, metric }: BioSignalChartProps) {
  const formattedData = data.map(point => ({
    ...point,
    t: format(new Date(point.t), 'MMM d'), // Format date for X-axis
  }));
  
  const customChartConfig = {
    [metric]: {
        label: metric,
        color: 'hsl(var(--primary))'
    }
  }

  return (
      <div className="h-64 w-full mt-4">
        <h4 className="font-semibold mb-2">{metric} Trend</h4>
        <ChartContainer config={customChartConfig} className="h-full w-full">
          <LineChart data={formattedData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="t" tickLine={false} axisLine={false} tickMargin={8} fontSize={12}/>
            <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
            <ChartTooltip 
              content={<ChartTooltipContent 
                formatter={(value, name) => (
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">{name}</span>
                    <span className="font-bold">{value}</span>
                  </div>
                )}
              />} 
            />
            <Line dataKey="v" name={metric} type="monotone" stroke="var(--color-value)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </div>
  );
}
