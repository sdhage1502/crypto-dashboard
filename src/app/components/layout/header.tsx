'use client';
import Link from 'next/link';
import { Star, TrendingUp } from 'lucide-react';
import { ThemeToggle } from '../ThemeToggle';
import { Button } from '../ui/button';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">CryptoDash</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link href="/watchlist">
              <Button variant="outline" size="sm" className="hidden sm:flex">
                <Star className="mr-2 h-4 w-4" />
                Watchlist
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
