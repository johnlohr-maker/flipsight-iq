import React from "react";
import { MapPin, Plus, Minus, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
export function SourcingMap() {
  return (
    <section className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Sourcing <span className="text-emerald-500">Hotspots</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-xl">
            IQ tracks inventory drops in real-time. See exactly where high-margin items are surfacing across the country.
          </p>
        </div>
        <div className="flex gap-2">
          <div className="h-4 w-4 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm font-bold text-emerald-500 uppercase tracking-widest">Live Sourcing Feed</span>
        </div>
      </div>
      <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-[2.5rem] bg-slate-950 border border-white/10 overflow-hidden shadow-2xl">
        {/* Abstract Map Grid */}
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(circle, #10b981 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        {/* Abstract Map Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1000 400">
          <path d="M0,200 Q250,100 500,200 T1000,200" fill="none" stroke="#10b981" strokeWidth="2" />
          <path d="M0,100 Q250,300 500,100 T1000,100" fill="none" stroke="#10b981" strokeWidth="1" />
        </svg>
        {/* Pulse Indicators */}
        <MapHotspot x="25%" y="40%" label="Estate Sale" roi="84%" type="Electronics" />
        <MapHotspot x="65%" y="60%" label="Goodwill Bins" roi="156%" type="Apparel" />
        <MapHotspot x="45%" y="25%" label="Thrift Shop" roi="210%" type="Collectibles" />
        <MapHotspot x="80%" y="35%" label="Flea Market" roi="92%" type="Furniture" />
        {/* Map UI Controls */}
        <div className="absolute bottom-6 right-6 flex flex-col gap-2">
          <div className="glass-dark p-1.5 rounded-xl border border-white/10 flex flex-col gap-1">
            <Button size="icon" variant="ghost" className="h-8 w-8 text-white hover:bg-white/10">
              <Plus className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8 text-white hover:bg-white/10">
              <Minus className="h-4 w-4" />
            </Button>
          </div>
          <Button size="icon" className="h-11 w-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-500/20">
            <Layers className="h-5 w-5 text-white" />
          </Button>
        </div>
        <div className="absolute top-6 left-6 glass-dark px-4 py-2 rounded-xl border border-white/10 text-white/80 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500" />
          Region: North America
        </div>
      </div>
    </section>
  );
}
function MapHotspot({ x, y, label, roi, type }: { x: string; y: string; label: string; roi: string; type: string }) {
  return (
    <div className="absolute group" style={{ left: x, top: y }}>
      <div className="relative flex items-center justify-center">
        <div className="absolute h-8 w-8 bg-emerald-500/40 rounded-full animate-ping" />
        <div className="h-3 w-3 bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
      </div>
      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
        <div className="glass-dark border border-white/10 rounded-xl p-3 min-w-[140px] text-white shadow-2xl">
          <div className="text-[10px] uppercase font-black text-emerald-400 mb-1">{label}</div>
          <div className="flex justify-between items-end">
            <div className="text-lg font-black">{roi} ROI</div>
            <div className="text-[10px] opacity-60 mb-1">{type}</div>
          </div>
        </div>
        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-black/40 mx-auto" />
      </div>
    </div>
  );
}