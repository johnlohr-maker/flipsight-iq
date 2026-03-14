import React from "react";
import { Trophy, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
export function CommunityLeaderboard() {
  const leaders = [
    { name: "ThriftKing_LA", item: "Vintage Synthesizer", roi: 1240, avatar: "https://i.pravatar.cc/100?u=tkla" },
    { name: "ResalePro_88", item: "Herman Miller Eames", roi: 860, avatar: "https://i.pravatar.cc/100?u=rp88" },
    { name: "FlipSiren", item: "Rare Pokémon Card", roi: 745, avatar: "https://i.pravatar.cc/100?u=fs" },
    { name: "J-Resale", item: "Industrial Coffee Maker", roi: 610, avatar: "https://i.pravatar.cc/100?u=jr" },
  ];
  const tickerItems = [
    { name: "ThriftQueen92", roi: "420", category: "Electronics" },
    { name: "FlipSiren", roi: "250", category: "Footwear" },
    { name: "RetroHunter", roi: "890", category: "Collectibles" },
    { name: "EstateExpert", roi: "180", category: "Furniture" },
  ];
  return (
    <section className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-black tracking-tight">
          Community <span className="text-emerald-500">ROI Leaderboard</span>
        </h2>
        <p className="text-xl text-muted-foreground">The proof is in the profit. Real flippers, real results.</p>
      </div>
      <div className="bg-card border border-border/50 rounded-[2.5rem] overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border/50 bg-secondary/30">
                <th className="px-8 py-6 text-sm font-bold uppercase tracking-widest text-muted-foreground">Rank</th>
                <th className="px-8 py-6 text-sm font-bold uppercase tracking-widest text-muted-foreground">Flipper</th>
                <th className="px-8 py-6 text-sm font-bold uppercase tracking-widest text-muted-foreground">Top Find</th>
                <th className="px-8 py-6 text-sm font-bold uppercase tracking-widest text-muted-foreground text-right">ROI %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {leaders.map((leader, i) => (
                <tr key={i} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-8 py-6">
                    {i === 0 ? (
                      <div className="h-8 w-8 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                        <Trophy className="h-5 w-5" />
                      </div>
                    ) : (
                      <span className="text-lg font-black text-muted-foreground/50 tabular-nums">#0{i + 1}</span>
                    )}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full border border-border overflow-hidden bg-secondary">
                        <img src={leader.avatar} alt={leader.name} />
                      </div>
                      <span className="font-bold">{leader.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-sm font-medium bg-secondary px-3 py-1 rounded-full">{leader.item}</span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className="text-xl font-black text-emerald-500 tabular-nums">{leader.roi}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Live Ticker Footer using new marquee animation */}
        <div className="bg-slate-950 p-6 border-t border-white/5 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap gap-12 w-max">
            {/* Double the items to create a seamless loop */}
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <LiveTickerItem 
                key={i}
                name={item.name} 
                roi={item.roi} 
                category={item.category} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function LiveTickerItem({ name, roi, category }: { name: string; roi: string; category: string }) {
  return (
    <div className="flex items-center gap-3 flex-shrink-0">
      <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,1)]" />
      <span className="text-xs font-bold text-white/40 uppercase tracking-widest">{category}</span>
      <span className="text-sm text-white font-medium">
        <span className="text-emerald-400 font-bold">@{name}</span> just found a <span className="text-emerald-400 font-bold">{roi}% ROI</span> item
      </span>
    </div>
  );
}