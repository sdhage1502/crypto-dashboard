'use client';
import { useState, useEffect, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { Header } from './components/layout/header';
import { CoinTable } from './components/CoinTable';
import { SearchAndFilters } from './components/SearchAndFilters';
import { MarketOverviewChart } from './components/MarketOverviewChart';
import { Button } from './components/ui/button';
import { coinGeckoAPI } from './utils/api';
import { Coin, FilterState } from './types/crypto';
import { useDebounce } from './hooks/useDebounce';

export default function Home() {
  const [allCoins, setAllCoins] = useState<Coin[]>([]);
  const [coins, setCoins] = useState<Coin[]>([]);
  const [filteredCoins, setFilteredCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    minMarketCap: '',
    maxMarketCap: '',
    priceChangeFilter: '',
  });

  const debouncedSearch = useDebounce(filters.search, 300);

  const fetchAllCoins = useCallback(async () => {
    try {
      const data = await coinGeckoAPI.getCoins(1, 250);
      setAllCoins(data);
    } catch (err) {
      console.error('Error fetching all coins:', err);
    }
  }, []);

  const fetchCoins = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await coinGeckoAPI.getCoins(currentPage, 50);
      setCoins(data);
      setTotalPages(10);
      
      if (currentPage === 1) {
        toast.success(`📊 Loaded ${data.length} cryptocurrencies`, {
          style: {
            background: 'hsl(var(--success))',
            color: 'hsl(var(--success-foreground))',
          },
        });
      }
    } catch (err) {
      const errorMessage = 'Failed to fetch cryptocurrency data. Please try again.';
      setError(errorMessage);
      toast.error(`❌ ${errorMessage}`, {
        style: {
          background: 'hsl(var(--destructive))',
          color: 'hsl(var(--destructive-foreground))',
        },
      });
      console.error('Error fetching coins:', err);
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  const applyFilters = useCallback(() => {
    const searchSource = debouncedSearch ? allCoins : coins;
    let filtered = [...searchSource];

    if (debouncedSearch) {
      filtered = filtered.filter(coin =>
        coin.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    if (filters.minMarketCap) {
      filtered = filtered.filter(coin => coin.market_cap >= parseFloat(filters.minMarketCap));
    }
    if (filters.maxMarketCap) {
      filtered = filtered.filter(coin => coin.market_cap <= parseFloat(filters.maxMarketCap));
    }

    if (filters.priceChangeFilter) {
      switch (filters.priceChangeFilter) {
        case 'positive':
          filtered = filtered.filter(coin => coin.price_change_percentage_24h > 0);
          break;
        case 'negative':
          filtered = filtered.filter(coin => coin.price_change_percentage_24h < 0);
          break;
        case 'above5':
          filtered = filtered.filter(coin => coin.price_change_percentage_24h > 5);
          break;
        case 'above10':
          filtered = filtered.filter(coin => coin.price_change_percentage_24h > 10);
          break;
        case 'below-5':
          filtered = filtered.filter(coin => coin.price_change_percentage_24h < -5);
          break;
        case 'below-10':
          filtered = filtered.filter(coin => coin.price_change_percentage_24h < -10);
          break;
      }
    }

    setFilteredCoins(filtered);
  }, [allCoins, coins, debouncedSearch, filters]);

  useEffect(() => {
    fetchAllCoins();
  }, [fetchAllCoins]);

  useEffect(() => {
    fetchCoins();
  }, [fetchCoins]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const handleRetry = () => {
    setError(null);
    fetchCoins();
    fetchAllCoins();
  };

  const marketStats = useMemo(() => {
    const totalMarketCap = coins.reduce((acc, coin) => acc + coin.market_cap, 0);
    const gainers = coins.filter(coin => coin.price_change_percentage_24h > 0).length;
    const losers = coins.filter(coin => coin.price_change_percentage_24h < 0).length;
    
    return { totalMarketCap, gainers, losers };
  }, [coins]);

  if (error) {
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
              <p className="text-muted-foreground max-w-md">{error}</p>
            </div>
            <Button onClick={handleRetry} size="lg">
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-primary to-blue-600 bg-clip-text text-transparent">
            Cryptocurrency Markets
          </h1>
          <p className="text-muted-foreground text-lg mb-6">
            Track the latest prices and market data for top cryptocurrencies
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="bg-card p-4 rounded-lg border shadow-sm">
              <div className="text-2xl font-bold text-primary">
                ${(marketStats.totalMarketCap / 1e12).toFixed(2)}T
              </div>
              <div className="text-sm text-muted-foreground">Total Market Cap</div>
            </div>
            <div className="bg-card p-4 rounded-lg border shadow-sm">
              <div className="text-2xl font-bold text-green-600">
                {marketStats.gainers}
              </div>
              <div className="text-sm text-muted-foreground">24h Gainers</div>
            </div>
            <div className="bg-card p-4 rounded-lg border shadow-sm">
              <div className="text-2xl font-bold text-red-600">
                {marketStats.losers}
              </div>
              <div className="text-sm text-muted-foreground">24h Losers</div>
            </div>
          </div>
        </div>

     

        {!loading && coins.length > 0 && (
          <div className="mb-6">
            <MarketOverviewChart coins={coins} />
          </div>
        )}

        {filteredCoins.length === 0 && !loading && (
          <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
              <span className="text-2xl">🔍</span>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-medium">No cryptocurrencies found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </div>
            <Button 
              onClick={() => setFilters({ search: '', minMarketCap: '', maxMarketCap: '', priceChangeFilter: '' })}
              variant="outline"
            >
              Clear Filters
            </Button>
          </div>
        )}
    <SearchAndFilters 
          filters={filters} 
          onFilterChange={setFilters}
          totalCoins={allCoins.length}
          filteredCount={filteredCoins.length}
        />
        <div className="mb-6">
          <CoinTable coins={filteredCoins} loading={loading} />
        </div>

        {!loading && filteredCoins.length > 0 && !debouncedSearch && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-8">
            <div className="text-sm text-muted-foreground">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
