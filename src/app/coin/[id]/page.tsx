'use client';
import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Star, TrendingUp, TrendingDown } from 'lucide-react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { Header } from '../../components/layout/header';
import { PriceChart } from '../../components/PriceChart';
import { VolumeChart } from '../../components/VolumeChart';
import { Button } from '../../components/ui/button';
import { coinGeckoAPI } from '../../utils/api';
import { formatPrice, formatMarketCap, formatSupply } from '../../utils/formatters';
import { CoinDetail, ChartData } from '../../types/crypto';
import { useWatchlist } from '../../hooks/useWatchlist';
import { cn } from '../../utils/cn';
import Link from 'next/link';

export default function CoinDetailPage() {
  const params = useParams();
  const router = useRouter();
  const coinId = params?.id as string;
  
  const [coinDetail, setCoinDetail] = useState<CoinDetail | null>(null);
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [timeRange, setTimeRange] = useState('7');
  const [loading, setLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();

  const fetchCoinDetail = useCallback(async () => {
    if (!coinId) return;
    
    const promise = coinGeckoAPI.getCoinDetail(coinId);
    
    toast.promise(promise, {
      loading: 'Loading coin data...',
      success: (data) => `${data.name} data loaded successfully! 🚀`,
      error: 'Failed to load coin data 😞',
    });

    try {
      setLoading(true);
      setError(null);
      const data = await promise;
      setCoinDetail(data);
    } catch (err) {
      setError('Failed to fetch coin details. Please try again.');
      console.error('Error fetching coin detail:', err);
    } finally {
      setLoading(false);
    }
  }, [coinId]);

  const fetchChartData = useCallback(async () => {
    if (!coinId) return;
    
    try {
      setChartLoading(true);
      const data = await coinGeckoAPI.getCoinChart(coinId, timeRange);
      setChartData(data);
    } catch (err) {
      console.error('Error fetching chart data:', err);
      setChartData(null);
    } finally {
      setChartLoading(false);
    }
  }, [coinId, timeRange]);

  useEffect(() => {
    if (coinId) {
      fetchCoinDetail();
      fetchChartData();
    }
  }, [coinId, fetchCoinDetail, fetchChartData]);

  useEffect(() => {
    if (coinId && timeRange) {
      fetchChartData();
    }
  }, [timeRange, coinId, fetchChartData]);

  const toggleWatchlist = () => {
    if (!coinDetail) return;
    
    if (isInWatchlist(coinId)) {
      removeFromWatchlist(coinId);
      toast(`${coinDetail.name} removed from watchlist`, {
        icon: '🗑️',
        style: {
          background: 'hsl(var(--card))',
          color: 'hsl(var(--card-foreground))',
          border: '1px solid hsl(var(--border))',
        }
      });
    } else {
      addToWatchlist(coinId);
      toast(`${coinDetail.name} added to watchlist!`, {
        icon: '⭐',
        style: {
          background: 'hsl(var(--success))',
          color: 'hsl(var(--success-foreground))',
        }
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-48"></div>
            <div className="bg-card p-6 rounded-lg border space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-muted rounded-full"></div>
                  <div className="space-y-2">
                    <div className="h-8 bg-muted rounded w-48"></div>
                    <div className="h-6 bg-muted rounded w-32"></div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="h-4 bg-muted rounded mb-2"></div>
                    <div className="h-6 bg-muted rounded"></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-card p-6 rounded-lg border">
              <div className="h-64 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !coinDetail) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center">
              <span className="text-4xl">😕</span>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Oops! Something went wrong</h2>
              <p className="text-muted-foreground">{error || 'Coin not found'}</p>
            </div>
            <Button onClick={() => router.back()}>
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/"
          className="inline-flex items-center text-primary hover:text-primary/80 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Markets
        </Link>

        <div className="bg-card p-6 rounded-lg border mb-6 shadow-lg">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <Image
                src={coinDetail.image} 
                alt={coinDetail.name} 
                width={64}
                height={64}
                className="w-16 h-16 rounded-full ring-2 ring-border"
                unoptimized
              />
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  {coinDetail.name}
                </h1>
                <p className="text-xl text-muted-foreground uppercase font-medium">
                  {coinDetail.symbol}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-3xl font-bold">
                  {formatPrice(coinDetail.current_price)}
                </div>
                <div className={cn(
                  "flex items-center justify-end text-lg font-semibold",
                  (coinDetail.price_change_percentage_24h ?? 0) >= 0 
                    ? "text-green-600 dark:text-green-400" 
                    : "text-red-600 dark:text-red-400"
                )}>
                  {(coinDetail.price_change_percentage_24h ?? 0) >= 0 ? (
                    <TrendingUp className="w-5 h-5 mr-1" />
                  ) : (
                    <TrendingDown className="w-5 h-5 mr-1" />
                  )}
                  {Math.abs(coinDetail.price_change_percentage_24h ?? 0).toFixed(2)}%
                </div>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={toggleWatchlist}
                className={cn(
                  "h-12 w-12 transition-all duration-200",
                  isInWatchlist(coinId) && "text-yellow-500 border-yellow-500 bg-yellow-50 dark:bg-yellow-950"
                )}
              >
                <Star className="w-5 h-5" fill={isInWatchlist(coinId) ? 'currentColor' : 'none'} />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-lg border">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Market Cap Rank</h3>
              <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                #{coinDetail.market_cap_rank ?? 'N/A'}
              </p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-lg border">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Market Cap</h3>
              <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                {formatMarketCap(coinDetail.market_cap)}
              </p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 rounded-lg border">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">24h Volume</h3>
              <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                {formatMarketCap(coinDetail.total_volume)}
              </p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 rounded-lg border">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">Circulating Supply</h3>
              <p className="text-2xl font-bold text-orange-700 dark:text-orange-300">
                {formatSupply(coinDetail.circulating_supply)}
              </p>
            </div>
          </div>
        </div>

        {chartData && !chartLoading && (
          <div className="space-y-6 mb-6">
            <PriceChart
              data={chartData}
              timeRange={timeRange}
              onTimeRangeChange={setTimeRange}
              coinName={coinDetail?.name}
            />
            <VolumeChart
              data={chartData}
              timeRange={timeRange}
              coinName={coinDetail?.name}
            />
          </div>
        )}

        {chartLoading && (
          <div className="bg-card p-6 rounded-lg border mb-6">
            <div className="h-64 bg-muted rounded animate-pulse"></div>
          </div>
        )}

        {coinDetail.description?.en && (
          <div className="bg-card p-6 rounded-lg border shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-primary">About {coinDetail.name}</h2>
            <div 
              className="text-muted-foreground leading-relaxed prose prose-sm max-w-none dark:prose-invert"
              dangerouslySetInnerHTML={{ 
                __html: coinDetail.description.en.replace(/<a /g, '<a target="_blank" rel="noopener noreferrer" ')
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
