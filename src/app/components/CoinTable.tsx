'use client';
import { Star, TrendingUp, TrendingDown, Eye } from 'lucide-react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { Coin } from '../types/crypto';
import { useWatchlist } from '../hooks/useWatchlist';
import { formatPrice, formatMarketCap } from '../utils/formatters';
import { cn } from '../utils/cn';
import { Skeleton } from './ui/skeleton';
import Link from 'next/link';

interface CoinTableProps {
  coins: Coin[];
  loading?: boolean;
}

export function CoinTable({ coins, loading }: CoinTableProps) {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();

  const toggleWatchlist = (coin: Coin, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isInWatchlist(coin.id)) {
      removeFromWatchlist(coin.id);
      toast.success(`${coin.name} removed from watchlist! 🗑️`, {
        style: {
          background: 'hsl(var(--card))',
          color: 'hsl(var(--card-foreground))',
          border: '1px solid hsl(var(--border))',
        },
      });
    } else {
      addToWatchlist(coin.id);
      toast.success(`${coin.name} added to watchlist! ⭐`, {
        style: {
          background: 'hsl(var(--success))',
          color: 'hsl(var(--success-foreground))',
        },
      });
    }
  };

  if (loading) {
    return <CoinTableSkeleton />;
  }

  return (
    <div className="rounded-lg border bg-card shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gradient-to-r from-muted/50 to-muted/30">
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground">#</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground">Coin</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground">Price</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground">24h %</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground hidden sm:table-cell">Market Cap</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground hidden md:table-cell">Volume</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin, index) => (
              <tr 
                key={coin.id} 
                className={cn(
                  "border-b last:border-b-0 transition-all duration-200 hover:bg-muted/30 group",
                  index % 2 === 0 ? "bg-background" : "bg-muted/10"
                )}
              >
                <td className="p-4 align-middle">
                  <div className={cn(
                    "flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-colors",
                    coin.market_cap_rank <= 10 ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-white" :
                    coin.market_cap_rank <= 50 ? "bg-gradient-to-r from-blue-400 to-blue-600 text-white" :
                    "bg-muted text-muted-foreground"
                  )}>
                    {coin.market_cap_rank}
                  </div>
                </td>
                
                <Link href={`/coin/${coin.id}`} className="contents group-hover:cursor-pointer">
                  <td className="p-4 align-middle">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Image 
                          src={coin.image} 
                          alt={coin.name} 
                          width={40}
                          height={40}
                          className="h-10 w-10 rounded-full ring-2 ring-border transition-transform group-hover:scale-110"
                          loading="lazy"
                          unoptimized
                        />
                        {coin.market_cap_rank <= 3 && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                            <span className="text-[8px] text-white font-bold">👑</span>
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate group-hover:text-primary transition-colors">
                          {coin.name}
                        </div>
                        <div className="text-xs text-muted-foreground uppercase font-medium">
                          {coin.symbol}
                        </div>
                      </div>
                    </div>
                  </td>
                  
                  <td className="p-4 align-middle">
                    <span className="text-sm font-bold text-foreground">
                      {formatPrice(coin.current_price)}
                    </span>
                  </td>
                  
                  <td className="p-4 align-middle">
                    <div className={cn(
                      "flex items-center text-sm font-bold px-2 py-1 rounded-full",
                      coin.price_change_percentage_24h >= 0 
                        ? "text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-950" 
                        : "text-red-700 bg-red-100 dark:text-red-400 dark:bg-red-950"
                    )}>
                      {coin.price_change_percentage_24h >= 0 ? (
                        <TrendingUp className="w-3 h-3 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-1" />
                      )}
                      {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                    </div>
                  </td>
                  
                  <td className="p-4 align-middle hidden sm:table-cell">
                    <span className="text-sm font-medium">
                      {formatMarketCap(coin.market_cap)}
                    </span>
                  </td>
                  
                  <td className="p-4 align-middle hidden md:table-cell">
                    <span className="text-sm text-muted-foreground">
                      {formatMarketCap(coin.total_volume)}
                    </span>
                  </td>
                </Link>
                
                <td className="p-4 align-middle">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => toggleWatchlist(coin, e)}
                      className={cn(
                        "p-2 rounded-full transition-all duration-200 hover:scale-110",
                        isInWatchlist(coin.id) 
                          ? "text-yellow-500 bg-yellow-100 dark:bg-yellow-950" 
                          : "text-muted-foreground hover:text-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-950"
                      )}
                      title={isInWatchlist(coin.id) ? "Remove from watchlist" : "Add to watchlist"}
                    >
                      <Star 
                        className="w-4 h-4" 
                        fill={isInWatchlist(coin.id) ? 'currentColor' : 'none'} 
                      />
                    </button>
                    
                    <Link href={`/coin/${coin.id}`}>
                      <button 
                        className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200 hover:scale-110"
                        title="View details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CoinTableSkeleton() {
  return (
    <div className="rounded-lg border bg-card shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gradient-to-r from-muted/50 to-muted/30">
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground">#</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground">Coin</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground">Price</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground">24h %</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground hidden sm:table-cell">Market Cap</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground hidden md:table-cell">Volume</th>
              <th className="h-12 px-4 text-left align-middle font-semibold text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 10 }).map((_, i) => (
              <tr key={i} className="border-b">
                <td className="p-4 align-middle">
                  <Skeleton className="h-8 w-8 rounded-full" />
                </td>
                <td className="p-4 align-middle">
                  <div className="flex items-center space-x-3">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                  </div>
                </td>
                <td className="p-4 align-middle">
                  <Skeleton className="h-4 w-20" />
                </td>
                <td className="p-4 align-middle">
                  <Skeleton className="h-6 w-16 rounded-full" />
                </td>
                <td className="p-4 align-middle hidden sm:table-cell">
                  <Skeleton className="h-4 w-24" />
                </td>
                <td className="p-4 align-middle hidden md:table-cell">
                  <Skeleton className="h-4 w-24" />
                </td>
                <td className="p-4 align-middle">
                  <div className="flex space-x-2">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <Skeleton className="h-8 w-8 rounded-full" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
