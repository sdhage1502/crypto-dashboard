export const formatPrice = (price: number | undefined | null): string => {
  // Handle undefined, null, or invalid numbers
  if (price === undefined || price === null || isNaN(price)) {
    return '$0.00';
  }
  
  if (price < 1) {
    return `$${price.toFixed(6)}`;
  }
  return `$${price.toLocaleString(undefined, { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  })}`;
};

export const formatMarketCap = (marketCap: number | undefined | null): string => {
  if (marketCap === undefined || marketCap === null || isNaN(marketCap)) {
    return '$0';
  }
  
  if (marketCap >= 1e12) {
    return `$${(marketCap / 1e12).toFixed(2)}T`;
  }
  if (marketCap >= 1e9) {
    return `$${(marketCap / 1e9).toFixed(2)}B`;
  }
  if (marketCap >= 1e6) {
    return `$${(marketCap / 1e6).toFixed(2)}M`;
  }
  return `$${marketCap.toLocaleString()}`;
};

export const formatPercentage = (percentage: number | undefined | null): string => {
  if (percentage === undefined || percentage === null || isNaN(percentage)) {
    return '0.00%';
  }
  return `${percentage >= 0 ? '+' : ''}${percentage.toFixed(2)}%`;
};

export const formatSupply = (supply: number | undefined | null): string => {
  if (supply === undefined || supply === null || isNaN(supply)) {
    return '0';
  }
  
  if (supply >= 1e12) {
    return `${(supply / 1e12).toFixed(2)}T`;
  }
  if (supply >= 1e9) {
    return `${(supply / 1e9).toFixed(2)}B`;
  }
  if (supply >= 1e6) {
    return `${(supply / 1e6).toFixed(2)}M`;
  }
  return supply.toLocaleString(undefined, { maximumFractionDigits: 0 });
};
