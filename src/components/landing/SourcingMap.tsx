import React, { useState } from "react";
import { MapPin, Plus, Minus, Layers, TrendingUp, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
export function SourcingMap() {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  const hotspots = [
    { id: '1', x: "25%", y: "40%", label: "Estate Sale", roi: 84, type: "Electronics", item: "Vintage Nikon Kit" },
    { id: '2', x: "65%", y: "60%", label: "Goodwill Bins", roi: 156, type: "Apparel", item: "90s Carhartt Jacket" },
    { id: '3', x: "45%", y: "25%", label: "Thrift Shop", roi: 210, type: "Collectibles", item: "1st Ed Pokemon Cards" },
    { id: '4', x: "80%", y: "35%", label: "Flea Market", roi: 92, type: "Furniture", item: "Mid-Century Nightstand" },
  ];
  return (
    <section className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Sourcing <span className="text-emerald-500">Hotspots</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
            Real-time heatmaps tracking where professional flippers are landing high-margin inventory.
          </p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,1)]" />
          <span className="text-xs font-black text-emerald-600 uppercase tracking-widest">Global Scan Active</span>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="relative flex-1 aspect-[16/9] lg:aspect-auto min-h-[400px] rounded-[2.5rem] bg-slate-950 border border-white/10 overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #10b981 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 1000 400" preserveAspectRatio="none">
            <path d="M0,200 Q250,100 500,200 T1000,200" fill="none" stroke="#10b981" strokeWidth="1" />
            <path d="M0,300 Q250,200 500,300 T1000,100" fill="none" stroke="#10b981" strokeWidth="1" />
          </svg>
          {hotspots.map((spot) => (
            <MapHotspot 
              key={spot.id}
              {...spot} 
              isActive={selectedHotspot === spot.id}
              onClick={() => setSelectedHotspot(selectedHotspot === spot.id ? null : spot.id)}
            />
          ))}
          <div className="absolute bottom-8 right-8 flex flex-col gap-2">
            <div className="bg-white/5 backdrop-blur-xl p-1.5 rounded-2xl border border-white/10 flex flex-col gap-1 shadow-2xl">
              <Button size="icon" variant="ghost" className="h-10 w-10 text-white hover:bg-white/10 rounded-xl"><Plus className="h-5 w-5" /></Button>
              <Button size="icon" variant="ghost" className="h-10 w-10 text-white hover:bg-white/10 rounded-xl"><Minus className="h-5 w-5" /></Button>
            </div>
            <Button size="icon" className="h-12 w-12 rounded-2xl bg-emerald-500 hover:bg-emerald-600 shadow-xl shadow-emerald-500/40">
              <Layers className="h-6 w-6 text-white" />
            </Button>
          </div>
        </div>
        <div className="lg:w-80 space-y-4">
          <div className="p-6 rounded-[2rem] bg-card border border-border/50 space-y-4 shadow-xl">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              Live Hits Feed
            </h3>
            <div className="space-y-3">
              {hotspots.map((spot) => (
                <motion.div 
                  key={spot.id}
                  whileHover={{ x: 4 }}
                  className={cn(
                    "p-3 rounded-xl border border-border/50 hover:bg-secondary/50 cursor-pointer transition-all",
                    selectedHotspot === spot.id && "border-emerald-500 bg-emerald-500/5"
                  )}
                  onClick={() => setSelectedHotspot(spot.id)}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{spot.label}</span>
                    <span className="text-[10px] font-bold text-muted-foreground">2m ago</span>
                  </div>
                  <div className="text-sm font-bold truncate">{spot.item}</div>
                  <div className="text-xs font-black text-emerald-500 mt-1">+{spot.roi}% ROI</div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="p-6 rounded-[2rem] bg-emerald-600 text-white space-y-2 relative overflow-hidden group shadow-xl">
            <div className="relative z-10">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2">Total Scanned</div>
              <div className="text-3xl font-black tabular-nums">124,092</div>
              <p className="text-xs text-white/70 font-medium">Daily listing analysis volume</p>
            </div>
            <DollarSign className="absolute -bottom-4 -right-4 h-24 w-24 opacity-10 group-hover:scale-110 transition-transform" />
          </div>
        </div>
      </div>
    </section>
  );
}
function MapHotspot({ x, y, label, roi, type, item, isActive, onClick }: { 
  x: string; y: string; label: string; roi: number; type: string; item: string; isActive: boolean; onClick: () => void;
}) {
  return (
    <div className="absolute" style={{ left: x, top: y }}>
      <button 
        onClick={onClick}
        className="relative flex items-center justify-center transition-transform hover:scale-125 focus:outline-none"
      >
        <div className={cn("absolute h-10 w-10 bg-emerald-500/40 rounded-full animate-ping", !isActive && "opacity-0")} />
        <div className={cn(
          "h-4 w-4 rounded-full border-2 border-white shadow-lg transition-all",
          isActive ? "bg-emerald-500 scale-125" : "bg-emerald-500/60"
        )} />
      </button>
      <AnimatePresence>
        {isActive && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 z-20"
          >
            <div className="bg-slate-900 border border-white/20 rounded-2xl p-4 min-w-[180px] text-white shadow-2xl">
              <div className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em] mb-2">{label}</div>
              <div className="space-y-1">
                <div className="text-base font-bold leading-tight">{item}</div>
                <div className="flex justify-between items-center pt-2 border-t border-white/10 mt-2">
                  <div className="text-lg font-black text-emerald-400">{roi}% ROI</div>
                  <div className="text-[10px] opacity-60 font-bold uppercase tracking-widest">{type}</div>
                </div>
              </div>
            </div>
            <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-slate-900 mx-auto" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}