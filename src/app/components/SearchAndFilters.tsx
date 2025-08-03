'use client';
import { useState } from 'react';
import { Search, Filter, X, TrendingUp, TrendingDown } from 'lucide-react';
import { FilterState } from '../types/crypto';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useDebounce } from '../hooks/useDebounce';
import { cn } from '../utils/cn';

interface SearchAndFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  totalCoins: number;
  filteredCount: number;
}

export function SearchAndFilters({ 
  filters, 
  onFilterChange, 
  totalCoins, 
  filteredCount 
}: SearchAndFiltersProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  
  const debouncedSearch = useDebounce(filters.search, 300);

  const handleInputChange = (field: keyof FilterState, value: string) => {
    onFilterChange({
      ...filters,
      [field]: value,
    });
  };

  const clearSearch = () => {
    onFilterChange({
      ...filters,
      search: '',
    });
  };

  const clearAllFilters = () => {
    onFilterChange({
      search: '',
      minMarketCap: '',
      maxMarketCap: '',
      priceChangeFilter: '',
    });
    setIsFilterOpen(false);
  };

  const hasActiveFilters = filters.minMarketCap || filters.maxMarketCap || filters.priceChangeFilter;

  return (
    <div className="bg-card p-6 rounded-lg shadow-lg mb-6 border">
      {/* Search Bar */}
      <div className="relative mb-4">
        <div className={cn(
          "relative transition-all duration-200",
          searchFocused ? "scale-[1.02]" : ""
        )}>
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            type="text"
            placeholder="Search cryptocurrencies by name or symbol..."
            value={filters.search}
            onChange={(e) => handleInputChange('search', e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className={cn(
              "pl-10 pr-10 h-12 text-base transition-all duration-200",
              searchFocused ? "ring-2 ring-primary/20" : "",
              filters.search ? "bg-primary/5" : ""
            )}
          />
          {filters.search && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        {/* Search Results Counter */}
        <div className="flex justify-between items-center mt-2 text-sm text-muted-foreground">
          <span>
            Showing {filteredCount.toLocaleString()} of {totalCoins.toLocaleString()} cryptocurrencies
          </span>
          {debouncedSearch && (
            <span className="text-primary font-medium">
              Results for &quot;{debouncedSearch}&quot;
            </span>
          )}
        </div>
      </div>

      {/* Filter Toggle */}
      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className={cn(
            "transition-all duration-200",
            hasActiveFilters ? "border-primary text-primary" : ""
          )}
        >
          <Filter className="w-4 h-4 mr-2" />
          Advanced Filters
          {hasActiveFilters && (
            <span className="ml-2 bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">
              Active
            </span>
          )}
        </Button>
        
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-destructive hover:text-destructive"
          >
            Clear All
          </Button>
        )}
      </div>

      {/* Advanced Filters */}
      {isFilterOpen && (
        <div className="mt-4 space-y-4 border-t pt-4 animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Market Cap Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Market Cap Range (USD)</label>
              <div className="flex space-x-2">
                <Input
                  type="number"
                  placeholder="Min"
                  value={filters.minMarketCap}
                  onChange={(e) => handleInputChange('minMarketCap', e.target.value)}
                  className="text-sm"
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={filters.maxMarketCap}
                  onChange={(e) => handleInputChange('maxMarketCap', e.target.value)}
                  className="text-sm"
                />
              </div>
            </div>

            {/* Price Change Filter */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">24h Price Change</label>
              <select
                value={filters.priceChangeFilter}
                onChange={(e) => handleInputChange('priceChangeFilter', e.target.value)}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="">All Changes</option>
                <option value="positive">📈 Positive (+)</option>
                <option value="negative">📉 Negative (-)</option>
                <option value="above5">🚀 Above +5%</option>
                <option value="above10">⭐ Above +10%</option>
                <option value="below-5">💥 Below -5%</option>
                <option value="below-10">🔻 Below -10%</option>
              </select>
            </div>

            {/* Quick Filters */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Quick Filters</label>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={filters.minMarketCap === '1000000000' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleInputChange('minMarketCap', 
                    filters.minMarketCap === '1000000000' ? '' : '1000000000'
                  )}
                  className="text-xs"
                >
                  $1B+ Market Cap
                </Button>
                <Button
                  variant={filters.priceChangeFilter === 'above5' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleInputChange('priceChangeFilter', 
                    filters.priceChangeFilter === 'above5' ? '' : 'above5'
                  )}
                  className="text-xs"
                >
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Hot (+5%)
                </Button>
                <Button
                  variant={filters.priceChangeFilter === 'below-5' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleInputChange('priceChangeFilter', 
                    filters.priceChangeFilter === 'below-5' ? '' : 'below-5'
                  )}
                  className="text-xs"
                >
                  <TrendingDown className="w-3 h-3 mr-1" />
                  Dip (-5%)
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
