'use client';
import { useState, useEffect, useCallback } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Header } from '../components/layout/header';
import { CoinTable } from '../components/CoinTable';
import { Button } from '../components/ui/button';
import { coinGeckoAPI } from '../utils/api';
import { Coin } from '../types/crypto';
import { useWatchlist } from '../hooks/useWatchlist';
import Link from 'next/link';

export default function WatchlistPage() {
  const [watchlistCoins, setWatchlistCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { watchlist } = useWatchlist();

  const fetchWatchlistCoins = useCallback(async () => {
    if (watchlist.length === 0) {
      setWatchlistCoins([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const allCoins = await coinGeckoAPI.getCoins(1, 250);
      const filteredCoins = allCoins.filter((coin: Coin) => watchlist.includes(coin.id));
      setWatchlistCoins(filteredCoins);
    } catch (err) {
      setError('Failed to fetch watchlist data. Please try again.');
      console.error('Error fetching watchlist coins:', err);
    } finally {
      setLoading(false);
    }
  }, [watchlist]);

  useEffect(() => {
    fetchWatchlistCoins();
  }, [fetchWatchlistCoins]);

  if (error) {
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
          
          <div className="flex flex-col items-center justify-center text-center space-y-6 py-16">
            <div className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center">
              <span className="text-4xl">😕</span>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Oops! Something went wrong</h2>
              <p className="text-muted-foreground">{error}</p>
            </div>
            <Button onClick={fetchWatchlistCoins}>
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/"
          className="inline-flex items-center text-primary hover:text-primary/80 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Markets
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Watchlist</h1>
          <p className="text-muted-foreground">
            {watchlist.length} {watchlist.length === 1 ? 'cryptocurrency' : 'cryptocurrencies'} in your watchlist
          </p>
        </div>

        {watchlist.length === 0 && !loading ? (
          <div className="flex flex-col items-center justify-center text-center space-y-6 py-16">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center">
              <span className="text-4xl">⭐</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-medium">Your watchlist is empty</h3>
              <p className="text-muted-foreground">Start adding cryptocurrencies to track your favorites</p>
            </div>
            <Link href="/">
              <Button size="lg">
                Browse Cryptocurrencies
              </Button>
            </Link>
          </div>
        ) : (
          <CoinTable coins={watchlistCoins} loading={loading} />
        )}
      </main>
    </div>
  );
}
