import React, { useEffect, useState, useMemo } from 'react';
import { Bookmark, ArrowLeft, BarChart3, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { FlipCard } from '@/components/FlipCard';
import { ProfitCalculatorSheet } from '@/components/ProfitCalculatorSheet';
import { useWatchlistStore } from '@/store/use-watchlist-store';
import { motion } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';
import { FlipItem } from '@shared/types';
export function WatchlistPage() {
  const items = useWatchlistStore((s) => s.items);
  const isLoading = useWatchlistStore((s) => s.isLoading);
  const initialize = useWatchlistStore((s) => s.initialize);
  const [selectedItem, setSelectedItem] = useState<FlipItem | null>(null);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  useEffect(() => {
    initialize();
  }, [initialize]);
  // Sort by ROI Descending - satisfying the "organized by potential ROI" requirement
  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => b.roi - a.roi);
  }, [items]);
  const totalPotentialProfit = useMemo(() => 
    items.reduce((acc, item) => acc + (item.sellPrice - item.buyPrice - item.estimatedFees), 0),
  [items]);
  const avgRoi = useMemo(() => 
    items.length > 0 ? items.reduce((acc, item) => acc + item.roi, 0) / items.length : 0,
  [items]);
  const handleOpenCalc = (item: FlipItem) => {
    setSelectedItem(item);
    setIsCalcOpen(true);
  };
  return (
    <AppLayout container>
      <div className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <Link to="/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-2">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Link>
            <h1 className="text-4xl font-black tracking-tight">
              Your <span className="text-emerald-500">FlipSight IQ</span> Watchlist
            </h1>
            <p className="text-muted-foreground">Highest potential ROI items appear at the top.</p>
          </div>
          {!isLoading && items.length > 0 && (
            <div className="flex gap-4">
              <div className="bg-secondary/50 p-4 rounded-2xl border border-border/50 min-w-[140px]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  <DollarSign className="h-3 w-3 text-emerald-500" />
                  Est. Profit
                </div>
                <div className="text-2xl font-black tabular-nums text-emerald-600 dark:text-emerald-400">
                  ${totalPotentialProfit.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
              </div>
              <div className="bg-secondary/50 p-4 rounded-2xl border border-border/50 min-w-[140px]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                  <BarChart3 className="h-3 w-3 text-indigo-500" />
                  Avg. ROI
                </div>
                <div className="text-2xl font-black tabular-nums">
                  {avgRoi.toFixed(1)}%
                </div>
              </div>
            </div>
          )}
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-video w-full rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : sortedItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <FlipCard 
                  item={item} 
                  onCalculate={handleOpenCalc}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center space-y-6 bg-secondary/20 rounded-3xl border-2 border-dashed border-border">
            <div className="h-20 w-20 rounded-full bg-secondary flex items-center justify-center">
              <Bookmark className="h-10 w-10 text-muted-foreground" />
            </div>
            <div className="space-y-2 max-w-sm">
              <h3 className="text-2xl font-bold">Your list is empty</h3>
              <p className="text-muted-foreground">
                You haven't saved any flips yet. Start exploring the dashboard to find profitable opportunities.
              </p>
            </div>
            <Button asChild size="lg" className="rounded-xl px-8 bg-emerald-600 hover:bg-emerald-700">
              <Link to="/dashboard">Discover Flips</Link>
            </Button>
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