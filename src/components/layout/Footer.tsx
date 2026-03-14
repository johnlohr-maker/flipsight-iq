import React from "react";
import { Link } from "react-router-dom";
import { TrendingUp } from "lucide-react";
export function Footer() {
  const currentYear = 2026;
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-7 w-7 rounded-lg bg-emerald-500 flex items-center justify-center shadow-md">
                <TrendingUp className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-foreground">
                FlipSight <span className="text-emerald-500">IQ</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              The professional edge for high-performance arbitrageurs. Precision data for superior ROI.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-1">
            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Company</h4>
              <nav className="flex flex-col gap-2">
                <Link to="/about" className="text-sm text-muted-foreground hover:text-emerald-500 transition-colors">
                  About Us
                </Link>
                <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-emerald-500 transition-colors">
                  Dashboard
                </Link>
              </nav>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Legal</h4>
              <nav className="flex flex-col gap-2">
                <Link to="/privacy" className="text-sm text-muted-foreground hover:text-emerald-500 transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="text-sm text-muted-foreground hover:text-emerald-500 transition-colors">
                  Terms of Service
                </Link>
              </nav>
            </div>
          </div>
          <div className="flex flex-col md:items-end justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              © {currentYear} FlipSight IQ. All rights reserved.
            </div>
            <div className="flex gap-4">
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center border border-border">
                <span className="sr-only">Social</span>
                <TrendingUp className="h-4 w-4 text-emerald-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}