'use client';
import { TrendingUp } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from './ui/chart';
import { Button } from './ui/button';
import { ChartData } from '../types/crypto';

interface PriceChartProps {
  data: ChartData;
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
  coinName?: string;
}

const chartConfig = {
  price: {
    label: 'Price',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function PriceChart({ data, timeRange, onTimeRangeChange, coinName = "Cryptocurrency" }: PriceChartProps) {
  const timeRanges = [
    { label: '24H', value: '1' },
    { label: '7D', value: '7' },
    { label: '30D', value: '30' },
    { label: '90D', value: '90' },
  ];

  const formatData = (prices: [number, number][]) => {
    if (!prices || prices.length === 0) return [];
    
    return prices.map(([timestamp, price]) => ({
      timestamp,
      price: Number(price.toFixed(6)),
      date: new Date(timestamp).toLocaleDateString(),
      time: new Date(timestamp).toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
    }));
  };

  const chartData = formatData(data.prices || []);
  
  // Calculate price change percentage
  const firstPrice = chartData[0]?.price || 0;
  const lastPrice = chartData[chartData.length - 1]?.price || 0;
  const priceChange = ((lastPrice - firstPrice) / firstPrice) * 100;
  const isPositive = priceChange >= 0;

  // Get time range label
  const currentRange = timeRanges.find(range => range.value === timeRange)?.label || '7D';

  return (
    <Card>
      <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
          <CardTitle>Price Chart</CardTitle>
          <CardDescription>
            {coinName} price over the last {currentRange.toLowerCase()}
          </CardDescription>
        </div>
        <div className="flex flex-wrap gap-2 p-6 pt-0 sm:pt-6">
          {timeRanges.map(({ label, value }) => (
            <Button
              key={value}
              onClick={() => onTimeRangeChange(value)}
              variant={timeRange === value ? 'default' : 'outline'}
              size="sm"
              className="h-8"
            >
              {label}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
              top: 12,
              bottom: 12,
            }}
          >
            <CartesianGrid 
              vertical={false}
              strokeDasharray="3 3"
            />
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
              tickFormatter={(value) => `$${value.toFixed(value < 1 ? 6 : 2)}`}
              domain={['dataMin', 'dataMax']}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    const date = new Date(Number(value));
                    return date.toLocaleString();
                  }}
                  formatter={(value, name) => [
                    `$${Number(value).toLocaleString(undefined, { 
                      minimumFractionDigits: 2, 
                      maximumFractionDigits: 6 
                    })}`,
                    name
                  ]}
                />
              }
            />
            <defs>
              <linearGradient id="fillPrice" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-price)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-price)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="price"
              type="natural"
              fill="url(#fillPrice)"
              fillOpacity={0.4}
              stroke="var(--color-price)"
              strokeWidth={2}
              dot={false}
              activeDot={{
                r: 6,
                style: { fill: "var(--color-price)" },
              }}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
      <CardFooter>
        <div className="flex w-full items-start gap-2 text-sm">
          <div className="grid gap-2">
            <div className="flex items-center gap-2 font-medium leading-none">
              {isPositive ? 'Up' : 'Down'} by {Math.abs(priceChange).toFixed(2)}% this {currentRange.toLowerCase()}
              <TrendingUp className={`h-4 w-4 ${isPositive ? 'text-green-500' : 'text-red-500 rotate-180'}`} />
            </div>
            <div className="flex items-center gap-2 leading-none text-muted-foreground">
              Showing price data for the selected time period
            </div>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
