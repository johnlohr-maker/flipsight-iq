import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, ArrowRight, ShieldCheck, Zap, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { motion } from 'framer-motion';
export function HomePage() {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = "FlipSight IQ - Professional Arbitrage Tool";
  }, []);
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
      <ThemeToggle />
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20 md:py-32 lg:py-40 flex flex-col items-center text-center space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border text-sm font-medium"
          >
            <TrendingUp className="h-4 w-4 text-emerald-500" />
            <span>Join 10,000+ Pro Arbitrageurs</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <h1 className="text-6xl md:text-8xl font-display font-extrabold tracking-tight">
              Arbitrage, <span className="text-emerald-500">Accelerated.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Find, calculate, and track high-margin flips across top marketplaces.
              Welcome to <span className="text-foreground font-bold italic">FlipSight <span className="text-emerald-500">IQ</span></span>.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              size="lg"
              onClick={() => navigate('/dashboard')}
              className="h-14 px-10 text-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/20 group"
            >
              Launch Dashboard
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-10 text-lg">
              View Features
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full pt-20 border-t border-border/50"
          >
            {[
              { icon: Zap, title: "Real-time Trends", desc: "Instantly see what's trending and where the profit margins are highest." },
              { icon: ShieldCheck, title: "Verified Fees", desc: "Automated calculations for eBay, Amazon, and Mercari seller fees." },
              { icon: BarChart3, title: "Data Density", desc: "Comprehensive historical pricing data at your fingertips." }
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left space-y-4 p-6 rounded-2xl hover:bg-secondary/50 transition-colors">
                <div className="h-12 w-12 rounded-xl bg-primary/5 flex items-center justify-center border border-border">
                  <f.icon className="h-6 w-6 text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold">{f.title}</h3>
                <p className="text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      <footer className="py-12 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground text-sm">
          &copy; 2024 FlipSight IQ. All rights reserved.
        </div>
      </footer>
    </div>
  );
}