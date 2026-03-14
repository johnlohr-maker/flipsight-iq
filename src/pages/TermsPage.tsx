import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Scale, Users, AlertCircle, Bookmark } from 'lucide-react';
export function TermsPage() {
  const sections = [
    {
      icon: Scale,
      title: "Acceptance of Terms",
      content: "By accessing FlipSight IQ, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the platform. We reserve the right to update these terms as market conditions evolve."
    },
    {
      icon: Users,
      title: "User Responsibilities",
      content: "You are responsible for maintaining the confidentiality of your account. You agree not to use automated scripts (scrapers) to extract data from FlipSight IQ beyond the intended user interface capabilities."
    },
    {
      icon: Bookmark,
      title: "Intellectual Property",
      content: "The proprietary algorithms, visual design, and aggregated market insights provided by FlipSight IQ are protected by copyright laws. Your 'Watchlist' data is yours, but the interface and metrics remain our property."
    },
    {
      icon: AlertCircle,
      title: "Limitation of Liability",
      content: "Arbitrage involves financial risk. While FlipSight IQ provides precision tools, we are not liable for any financial losses incurred through buying or selling activities based on our metrics. Market volatility is outside our control."
    }
  ];
  return (
    <AppLayout container>
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="space-y-4">
          <h1 className="text-4xl font-black tracking-tight">Terms of Service</h1>
          <p className="text-muted-foreground">Effective Date: January 1, 2026</p>
        </header>
        <div className="space-y-10">
          {sections.map((section, i) => (
            <div key={i} className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <section.icon className="h-5 w-5 text-emerald-500" />
                </div>
                <h2 className="text-2xl font-bold">{section.title}</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed pl-13 border-l-2 border-emerald-500/20 ml-5 py-2">
                {section.content}
              </p>
            </div>
          ))}
        </div>
        <section className="mt-16 space-y-6">
          <h2 className="text-2xl font-bold">Platform Usage Agreement</h2>
          <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground space-y-4">
            <p>
              Users are granted a non-exclusive license to use the analytical tools provided for the purpose of identifying resale opportunities. Redistribution of FlipSight IQ data via competing platforms is strictly prohibited.
            </p>
            <p>
              FlipSight IQ reserves the right to terminate access for users found to be in violation of these terms or engaged in fraudulent activity within the marketplace ecosystems we monitor.
            </p>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}