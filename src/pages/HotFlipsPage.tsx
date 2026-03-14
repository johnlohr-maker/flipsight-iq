import React, { useState, useEffect } from 'react';
import { Zap, Clock, ArrowUpRight, Calculator } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { api } from '@/lib/api-client';
import { FlipItem } from '@shared/types';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProfitCalculatorSheet } from '@/components/ProfitCalculatorSheet';
import { toast } from 'sonner';
export function HotFlipsPage() {
  const [flips, setFlips] = useState<FlipItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<FlipItem | null>(null);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  useEffect(() => {
    const fetchHotFlips = async () => {
      try {
        const data = await api<FlipItem[]>('/api/flips');
        // Filter for "Hot" items: ROI > 150%
        setFlips(data.filter(f => f.roi >= 150).sort((a, b) => b.roi - a.roi));
      } catch (e) {
        console.error("Failed to fetch hot flips", e);
        toast.error("Connectivity Issue", {
          description: "Could not sync with the Pulse stream. Please check your connection."
        });
      } finally {
        setLoading(false);
      }
    };
    fetchHotFlips();
  }, []);
  const handleOpenCalc = (item: FlipItem) => {
    setSelectedItem(item);
    setIsCalcOpen(true);
  };
  const handleViewDeal = (flip: FlipItem) => {
    toast.success("Redirecting to Marketplace", {
      description: `Opening ${flip.destination} listing for ${flip.title}...`,
      duration: 3000,
    });
  };
  return (
    <AppLayout container>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-950 p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400">
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-500/40 blur-md rounded-full animate-pulse" />
                <Zap className="h-5 w-5 relative fill-current" />
              </div>
              <span className="text-xs font-black uppercase tracking-[0.2em]">Real-time Opportunity Stream</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
              Hot <span className="text-emerald-500">Flips Pulse</span>
            </h1>
            <p className="text-slate-400 max-w-md">Surfacing the top 1% of high-velocity resale deals across all monitored marketplaces.</p>
          </div>
          <div className="relative z-10 flex gap-4">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 min-w-[120px]">
              <div className="text-[10px] font-bold text-white/40 uppercase mb-1">Active Hits</div>
              <div className="text-3xl font-black text-white tabular-nums">{flips.length}</div>
            </div>
          </div>
        </header>
        <div className="grid gap-4">
          <AnimatePresence mode="popLayout">
            {loading ? (
              [...Array(5)].map((_, i) => (
                <div key={i} className="h-24 w-full bg-secondary animate-pulse rounded-2xl" />
              ))
            ) : (
              flips.map((flip, idx) => (
                <motion.div
                  key={flip.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative flex flex-col md:flex-row items-center gap-6 p-6 rounded-2xl bg-card border border-border/50 hover:border-emerald-500/50 hover:bg-emerald-500/[0.02] transition-all"
                >
                  <div className="h-20 w-20 rounded-xl overflow-hidden flex-shrink-0 bg-secondary border border-border">
                    <img src={flip.imageUrl} alt={flip.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-wider py-0 px-1.5 border-emerald-500/30 text-emerald-600 bg-emerald-500/5">
                        High Velocity
                      </Badge>
                      <span className="flex items-center gap-1 text-xs text-emerald-500 font-bold">
                        <Clock className="h-3 w-3" />
                        Added 4m ago
                      </span>
                    </div>
                    <h3 className="text-lg font-bold tracking-tight truncate">{flip.title}</h3>
                    <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      <span>{flip.source}</span>
                      <span className="text-emerald-500">→</span>
                      <span>{flip.destination}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-8 pr-4 group-hover:translate-x-1 transition-transform">
                    <div className="text-right">
                      <div className="text-[10px] font-bold text-muted-foreground uppercase mb-0.5">ROI %</div>
                      <div className="text-3xl font-black text-emerald-500 tabular-nums flex items-center justify-end gap-1">
                        {flip.roi.toFixed(0)}%
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="text-right hidden sm:block">
                      <div className="text-[10px] font-bold text-muted-foreground uppercase mb-0.5">Est. Net</div>
                      <div className="text-xl font-bold text-foreground tabular-nums">
                        +${(flip.sellPrice - flip.buyPrice - flip.estimatedFees).toFixed(0)}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-12 w-12 rounded-xl border-border/50 hover:border-emerald-500/50"
                      onClick={() => handleOpenCalc(flip)}
                    >
                      <Calculator className="h-5 w-5" />
                    </Button>
                    <Button
                      size="sm"
                      className="h-12 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all hover:shadow-lg hover:shadow-emerald-500/20"
                      onClick={() => handleViewDeal(flip)}
                    >
                      View Deal
                    </Button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
      <ProfitCalculatorSheet item={selectedItem} open={isCalcOpen} onOpenChange={setIsCalcOpen} />
    </AppLayout>
  );
}