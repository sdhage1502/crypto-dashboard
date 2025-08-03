'use client';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from './ui/chart';
import { ChartData } from '../types/crypto';
import { formatMarketCap } from '../utils/formatters';

interface VolumeChartProps {
  data: ChartData;
  timeRange: string;
  coinName?: string;
}

const chartConfig = {
  volume: {
    label: 'Volume',
    color: 'hsl(var(--muted-foreground))',
  },
} satisfies ChartConfig;

export function VolumeChart({ data, timeRange, coinName = "Cryptocurrency" }: VolumeChartProps) {
  const formatData = (volumes: [number, number][]) => {
    if (!volumes || volumes.length === 0) return [];
    
    return volumes.map(([timestamp, volume]) => ({
      timestamp,
      volume: Number(volume.toFixed(0)),
      date: new Date(timestamp).toLocaleDateString(),
    }));
  };

  const chartData = formatData(data.total_volumes || []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trading Volume</CardTitle>
        <CardDescription>
          {coinName} trading volume over time
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
              top: 12,
              bottom: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="timestamp"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                if (timeRange === '1') {
                  return date.toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  });
                }
                return date.toLocaleDateString([], { 
                  month: 'short', 
                  day: 'numeric' 
                });
              }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => formatMarketCap(value)}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    const date = new Date(Number(value));
                    return date.toLocaleString();
                  }}
                  formatter={(value) => [
                    formatMarketCap(Number(value)),
                    'Volume'
                  ]}
                />
              }
            />
            <Bar
              dataKey="volume"
              fill="var(--color-volume)"
              radius={2}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
