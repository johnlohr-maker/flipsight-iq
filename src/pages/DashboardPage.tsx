import React, { useState, useMemo, useEffect } from 'react';
import { Search, SlidersHorizontal, TrendingUp, Filter, Bookmark, Loader2 } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { FlipCard } from '@/components/FlipCard';
import { ProfitCalculatorSheet } from '@/components/ProfitCalculatorSheet';
import { FlipItem } from '@shared/types';
import { motion } from 'framer-motion';
import { useWatchlistStore } from '@/store/use-watchlist-store';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api-client';
type FilterType = 'all' | 'high-roi' | 'low-comp';
export function DashboardPage() {
  const [flips, setFlips] = useState<FlipItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedItem, setSelectedItem] = useState<FlipItem | null>(null);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const items = useWatchlistStore(s => s.items);
  const initializeWatchlist = useWatchlistStore(s => s.initialize);
  const searchQuery = useWatchlistStore(s => s.searchQuery);
  const setSearchQuery = useWatchlistStore(s => s.setSearchQuery);
  const watchlistCount = items.length;
  useEffect(() => {
    const loadData = async () => {
      try {
        const [flipsData] = await Promise.all([
          api<FlipItem[]>('/api/flips'),
          initializeWatchlist()
        ]);
        setFlips(flipsData);
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, [initializeWatchlist]);
  const filteredFlips = useMemo(() => {
    return flips.filter(flip => {
      const matchesSearch = flip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          flip.category.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesSearch) return false;
      if (activeFilter === 'high-roi') return flip.roi >= 100;
      if (activeFilter === 'low-comp') return flip.buyPrice > 100;
      return true;
    });
  }, [flips, searchQuery, activeFilter]);
  const handleOpenCalc = (item: FlipItem) => {
    setSelectedItem(item);
    setIsCalcOpen(true);
  };
  return (
    <AppLayout container>
      <div className="space-y-10">
        <section className="relative py-12 px-6 rounded-3xl overflow-hidden bg-slate-950 text-white shadow-2xl border border-white/5">
          <div className="absolute top-0 right-0 w-[50%] h-full bg-emerald-500/10 skew-x-12 translate-x-1/2 pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-6">
            <div className="flex items-center gap-3">
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-none">
                Find your next <span className="text-emerald-400">Winning Flip.</span>
              </h1>
              {watchlistCount > 0 && (
                <Badge className="bg-emerald-500 hover:bg-emerald-600 text-white border-none gap-1.5 py-1 px-3">
                  <Bookmark className="h-3 w-3 fill-current" />
                  {watchlistCount} Saved
                </Badge>
              )}
            </div>
            <p className="text-white/60 text-lg">
              Explore FlipSight IQ insights across 12+ premium marketplaces.
            </p>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                <Input
                  placeholder="Search products, brands, or categories..."
                  className="h-14 pl-12 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:bg-white/10 transition-all rounded-xl focus:ring-emerald-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button size="icon" variant="outline" className="h-14 w-14 rounded-xl bg-white/5 border-white/10 hover:bg-white/10">
                <SlidersHorizontal className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-emerald-500" />
            <h2 className="text-2xl font-bold tracking-tight">Trending Opportunities</h2>
          </div>
          <div className="flex gap-2">
            <Button
              variant={activeFilter === 'all' ? 'default' : 'outline'}
              size="sm"
              className="rounded-full px-5"
              onClick={() => setActiveFilter('all')}
            >
              All Categories
            </Button>
            <Button
              variant={activeFilter === 'high-roi' ? 'default' : 'outline'}
              size="sm"
              className="rounded-full px-5"
              onClick={() => setActiveFilter('high-roi')}
            >
              High ROI (100%+)
            </Button>
            <Button
              variant={activeFilter === 'low-comp' ? 'default' : 'outline'}
              size="sm"
              className="rounded-full px-5"
              onClick={() => setActiveFilter('low-comp')}
            >
              Low Competition
            </Button>
          </div>
        </div>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-40 space-y-6">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full" />
              <Loader2 className="h-12 w-12 text-emerald-500 animate-spin relative" />
            </div>
            <p className="text-muted-foreground font-semibold text-lg tracking-tight">Scanning marketplaces...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredFlips.map((flip, idx) => (
              <motion.div
                key={flip.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <FlipCard
                  item={flip}
                  onCalculate={handleOpenCalc}
                />
              </motion.div>
            ))}
            {filteredFlips.length === 0 && (
              <div className="col-span-full py-20 text-center space-y-4">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
                  <Filter className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold">No flips found</h3>
                <p className="text-muted-foreground">Try adjusting your search or filters to find more opportunities.</p>
                <Button variant="link" onClick={() => { setSearchQuery(''); setActiveFilter('all'); }}>
                  Reset everything
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
      <ProfitCalculatorSheet
        item={selectedItem}
        open={isCalcOpen}
        onOpenChange={setIsCalcOpen}
      />
    </AppLayout>
  );
}