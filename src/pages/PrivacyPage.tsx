import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Shield, Lock, Eye, FileText } from 'lucide-react';
export function PrivacyPage() {
  const sections = [
    {
      icon: Eye,
      title: "Data We Collect",
      content: "FlipSight IQ collects minimal personal information necessary to provide our service. This includes your account credentials, saved watchlist items, and calculator preferences. We do not sell your personal data to third parties."
    },
    {
      icon: Lock,
      title: "Security Protocols",
      content: "Our platform utilizes Cloudflare's enterprise-grade encryption and isolated Durable Objects for storage. Your data is encrypted at rest and in transit, ensuring that your sourcing insights remain your intellectual property."
    },
    {
      icon: Shield,
      title: "Third-Party Integration",
      content: "When you analyze products, we may query third-party marketplace APIs. These requests are anonymized to protect your specific sourcing location and identity."
    },
    {
      icon: FileText,
      title: "Cookies and Tracking",
      content: "We use essential cookies to maintain your session and remember your theme/calculator preferences. We do not use cross-site tracking or invasive advertising pixels."
    }
  ];
  return (
    <AppLayout container>
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="space-y-4">
          <h1 className="text-4xl font-black tracking-tight">Privacy Policy</h1>
          <p className="text-muted-foreground">Last Updated: January 1, 2026</p>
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
        <div className="p-8 rounded-2xl bg-secondary/50 border border-border/50 mt-12">
          <p className="text-sm text-muted-foreground text-center">
            Questions about our privacy practices? Contact our security team at <span className="text-emerald-500 font-medium">privacy@flipsight-iq.com</span>
          </p>
        </div>
      </div>
    </AppLayout>
  );
}