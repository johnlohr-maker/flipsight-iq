import React from 'react';
import { TrendingUp, MoreVertical, BookmarkPlus, BookmarkCheck, Calculator } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FlipItem } from '@/lib/mock-flips';
import { cn } from '@/lib/utils';
import { useWatchlistStore } from '@/store/use-watchlist-store';
import { toast } from 'sonner';
interface FlipCardProps {
  item: FlipItem;
  onCalculate?: (item: FlipItem) => void;
}
export function FlipCard({ item, onCalculate }: FlipCardProps) {
  const toggleItem = useWatchlistStore((s) => s.toggleItem);
  const items = useWatchlistStore((s) => s.items);
  const isWatched = !!items.find((i) => i.id === item.id);
  const handleToggleWatch = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleItem(item);
    if (!isWatched) {
      toast.success('Added to watchlist', {
        description: item.title,
      });
    } else {
      toast.info('Removed from watchlist');
    }
  };
  const netProfit = item.sellPrice - item.buyPrice - item.estimatedFees;
  return (
    <Card className="group relative overflow-hidden bg-card border-border/50 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <Badge className="absolute top-3 left-3 bg-white/20 backdrop-blur-md border-white/30 text-white font-semibold">
          {item.category}
        </Badge>
        <div className="absolute bottom-3 right-3 flex flex-col items-end">
          <div className="text-xs text-white/80 font-medium uppercase tracking-wider">Potential ROI</div>
          <div className="text-2xl font-bold text-emerald-400 tabular-nums">
            {item.roi.toFixed(1)}%
          </div>
        </div>
      </div>
      <CardHeader className="p-4 space-y-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-bold text-lg leading-tight line-clamp-2">{item.title}</h3>
          <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="bg-secondary px-2 py-0.5 rounded">{item.source}</span>
          <span>→</span>
          <span className="bg-secondary px-2 py-0.5 rounded">{item.destination}</span>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 border-b border-border/50">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Buy Price</span>
            <div className="text-lg font-bold tabular-nums">${item.buyPrice}</div>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Sell Price</span>
            <div className="text-lg font-bold tabular-nums">${item.sellPrice}</div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold">Net Profit</span>
            <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 tabular-nums">
              +${netProfit.toFixed(2)}
            </span>
          </div>
          <TrendingUp className="h-5 w-5 text-emerald-500" />
        </div>
      </CardContent>
      <CardFooter className="p-2 grid grid-cols-2 gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-xs gap-1.5 h-9 hover:bg-emerald-500/10"
          onClick={() => onCalculate?.(item)}
        >
          <Calculator className="h-3.5 w-3.5" />
          Calculate
        </Button>
        <Button 
          variant={isWatched ? "secondary" : "ghost"}
          size="sm" 
          className={cn(
            "w-full text-xs gap-1.5 h-9 transition-colors",
            isWatched && "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
          )}
          onClick={handleToggleWatch}
        >
          {isWatched ? (
            <>
              <BookmarkCheck className="h-3.5 w-3.5" />
              Watched
            </>
          ) : (
            <>
              <BookmarkPlus className="h-3.5 w-3.5" />
              Watch
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}