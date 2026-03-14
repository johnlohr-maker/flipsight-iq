import React from "react";
import { Store, ShoppingBag, Banknote, Quote } from "lucide-react";
import { motion } from "framer-motion";
export function ThriftValueProps() {
  const cards = [
    {
      icon: Banknote,
      title: "Massive ROI",
      desc: "Identify items with 300%+ potential before you even reach the checkout counter.",
    },
    {
      icon: Store,
      title: "Sourcing Intelligence",
      desc: "Know exactly which local thrift chains are seeing the highest volume of high-value inventory.",
    },
    {
      icon: ShoppingBag,
      title: "Category Scanning",
      desc: "From vintage tech to designer footwear, master every aisle with data-backed confidence.",
    },
  ];
  return (
    <section className="space-y-16">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-5xl font-black tracking-tight">
          Why Thrift Flippers Love <span className="text-emerald-500">IQ</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Built by resellers, for resellers. We turn your hunting hobby into a precision business.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -5 }}
            className="p-8 rounded-3xl bg-secondary/30 border border-border/50 space-y-4 hover:bg-emerald-500/5 hover:border-emerald-500/30 hover:shadow-[0_0_40px_-15px_rgba(16,185,129,0.2)] transition-all duration-300"
          >
            <div className="h-12 w-12 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
              <card.icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">{card.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{card.desc}</p>
          </motion.div>
        ))}
      </div>
      <div className="bg-emerald-600 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden group">
        <Quote className="absolute -top-6 -left-6 h-32 w-32 opacity-10 group-hover:scale-110 transition-transform duration-500" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-4">
            <p className="text-2xl md:text-4xl font-black leading-tight">
              "Turn $5 garage sale finds into $500 eBay wins with the right data."
            </p>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full border-2 border-white/20 bg-white/10 flex items-center justify-center overflow-hidden">
                <img src="https://i.pravatar.cc/100?u=thriftqueen" alt="ThriftQueen92" />
              </div>
              <div>
                <div className="font-bold">ThriftQueen92</div>
                <div className="text-white/70 text-sm">Verified Power Seller • 420% Avg ROI</div>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center min-w-[200px]">
            <div className="text-sm font-bold uppercase tracking-widest opacity-80">Latest Find</div>
            <div className="text-3xl font-black mt-1">$450 Profit</div>
            <div className="text-xs mt-2 text-white/60">Vintage Leica M3 Case</div>
          </div>
        </div>
      </div>
    </section>
  );
}