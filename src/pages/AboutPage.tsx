import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { TrendingUp, Target, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
export function AboutPage() {
  return (
    <AppLayout container>
      <div className="space-y-16">
        <section className="text-center space-y-6 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 text-sm font-bold uppercase tracking-wider"
          >
            Our Mission
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight">
            The <span className="text-emerald-500">IQ Advantage</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            FlipSight IQ was born from a simple realization: the gap between professional arbitrageurs and casual sellers is defined by the quality of their data.
          </p>
        </section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: "Precision Data",
              desc: "We aggregate historical pricing from over 12 premium marketplaces to give you an exact target, not a guess."
            },
            {
              icon: Zap,
              title: "Institutional Speed",
              desc: "Our engine processes market shifts in real-time, surfacing opportunities before the crowd arrives."
            },
            {
              icon: ShieldCheck,
              title: "ROI Protection",
              desc: "Integrated fee calculators for eBay, Amazon, and Mercari ensure your net profit is guaranteed, not estimated."
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-secondary/30 border border-border/50 space-y-4 hover:bg-secondary/50 transition-colors"
            >
              <div className="h-12 w-12 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
        <section className="rounded-3xl bg-slate-950 text-white p-10 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full" />
          <div className="relative z-10 max-w-2xl space-y-6">
            <h2 className="text-3xl font-bold">Built for Power Users</h2>
            <p className="text-white/70 text-lg leading-relaxed">
              Whether you're sourcing from thrift stores or liquidating wholesale pallets, FlipSight IQ provides the high-density information environment required for split-second decision making.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-10 w-10 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium text-emerald-400">Trusted by 10,000+ Professionals</p>
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}