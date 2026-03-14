import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { User, Shield, Bell, ShoppingCart, Globe, Save } from 'lucide-react';
export function SettingsPage() {
  return (
    <AppLayout container>
      <div className="space-y-10">
        <header className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight">System <span className="text-emerald-500">Settings</span></h1>
          <p className="text-muted-foreground text-lg">Manage your FlipSight IQ profile and platform preferences.</p>
        </header>
        <Tabs defaultValue="profile" className="space-y-8">
          <TabsList className="bg-secondary/50 p-1 rounded-xl h-auto flex-wrap sm:flex-nowrap">
            <TabsTrigger value="profile" className="rounded-lg py-2.5 px-6 font-bold gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <User className="h-4 w-4" /> Profile
            </TabsTrigger>
            <TabsTrigger value="marketplaces" className="rounded-lg py-2.5 px-6 font-bold gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <ShoppingCart className="h-4 w-4" /> Marketplaces
            </TabsTrigger>
            <TabsTrigger value="notifications" className="rounded-lg py-2.5 px-6 font-bold gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Bell className="h-4 w-4" /> Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="rounded-lg py-2.5 px-6 font-bold gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Shield className="h-4 w-4" /> Security
            </TabsTrigger>
          </TabsList>
          <TabsContent value="profile" className="space-y-6">
            <Card className="border-border/50 rounded-[2rem] shadow-xl">
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>Update your personal details and professional seller level.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="Resale Pro" className="h-12 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" defaultValue="pro@flipsight-iq.com" className="h-12 rounded-xl" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Seller Bio</Label>
                  <Input id="bio" defaultValue="Focusing on vintage electronics and designer streetwear." className="h-12 rounded-xl" />
                </div>
                <Button className="bg-emerald-600 hover:bg-emerald-700 h-12 px-8 rounded-xl font-bold gap-2">
                  <Save className="h-4 w-4" /> Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="marketplaces" className="space-y-6">
            <Card className="border-border/50 rounded-[2rem] shadow-xl">
              <CardHeader>
                <CardTitle>Global Presets</CardTitle>
                <CardDescription>Configure default calculations for your preferred marketplaces.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {[
                    { name: "eBay", fee: "13.25%", active: true },
                    { name: "Amazon FBA", fee: "15.00%", active: true },
                    { name: "Mercari", fee: "10.00%", active: false },
                    { name: "Poshmark", fee: "20.00%", active: true }
                  ].map((m) => (
                    <div key={m.name} className="flex items-center justify-between p-4 rounded-2xl bg-secondary/30 border border-border/50">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-xl bg-background flex items-center justify-center border border-border">
                          <Globe className="h-5 w-5 text-emerald-500" />
                        </div>
                        <div>
                          <div className="font-bold">{m.name}</div>
                          <div className="text-xs text-muted-foreground font-medium">Standard Fee: {m.fee}</div>
                        </div>
                      </div>
                      <Switch checked={m.active} />
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-border/50">
                   <div className="space-y-2 max-w-sm">
                    <Label>Default Shipping Cost ($)</Label>
                    <Input type="number" defaultValue="12.00" className="h-12 rounded-xl font-bold" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="notifications" className="space-y-6">
             <Card className="border-border/50 rounded-[2rem] shadow-xl">
              <CardHeader>
                <CardTitle>Alert Preferences</CardTitle>
                <CardDescription>Stay updated on hot flips and market shifts.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { title: "Hot Flip Alerts", desc: "Notify me when a new flip with >200% ROI is found.", checked: true },
                  { title: "Watchlist Price Drops", desc: "Notify me if an item on my watchlist becomes more profitable.", checked: true },
                  { title: "Daily Market Summary", desc: "Send a daily email digest of top trending categories.", checked: false }
                ].map((n, i) => (
                  <div key={i} className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <div className="font-bold">{n.title}</div>
                      <div className="text-sm text-muted-foreground">{n.desc}</div>
                    </div>
                    <Switch checked={n.checked} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}