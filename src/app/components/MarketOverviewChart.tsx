'use client';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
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
import { Coin } from '../types/crypto';
import { formatMarketCap } from '../utils/formatters';

interface MarketOverviewChartProps {
  coins: Coin[];
}

const chartConfig = {
  marketCap: {
    label: 'Market Cap',
    color: 'hsl(var(--primary))',
  },
  positive: {
    label: 'Positive',
    color: 'hsl(142.1 76.2% 36.3%)',
  },
  negative: {
    label: 'Negative',
    color: 'hsl(0 84.2% 60.2%)',
  },
} satisfies ChartConfig;

export function MarketOverviewChart({ coins }: MarketOverviewChartProps) {
  const topCoins = coins.slice(0, 10).map((coin) => ({
    name: coin.symbol.toUpperCase(),
    marketCap: coin.market_cap,
    priceChange: coin.price_change_percentage_24h,
    rank: coin.market_cap_rank,
  }));

  const positiveCoins = coins.filter(coin => coin.price_change_percentage_24h > 0).length;
  const negativeCoins = coins.filter(coin => coin.price_change_percentage_24h < 0).length;

  return (
    <Card>
      <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
          <CardTitle>Market Overview</CardTitle>
          <CardDescription>
            Top 10 cryptocurrencies by market cap
          </CardDescription>
        </div>
        <div className="flex gap-4 p-6 pt-0 sm:pt-6 text-sm">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <span className="text-green-500">{positiveCoins} Up</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingDown className="h-4 w-4 text-red-500" />
            <span className="text-red-500">{negativeCoins} Down</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart
            accessibilityLayer
            data={topCoins}
            margin={{
              left: 12,
              right: 12,
              top: 12,
              bottom: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval={0}
              angle={-45}
              textAnchor="end"
              height={60}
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
                  formatter={(value) => [
                    formatMarketCap(Number(value)),
                    'Market Cap'
                  ]}
                />
              }
            />
            <defs>
              <linearGradient id="fillMarketCap" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-marketCap)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-marketCap)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="marketCap"
              type="natural"
              fill="url(#fillMarketCap)"
              fillOpacity={0.4}
              stroke="var(--color-marketCap)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
