import React, { useState, useEffect } from 'react';
import { Calculator, DollarSign, Percent, Info, Target, ShoppingBag, Landmark } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { FlipItem } from '@shared/types';
import { cn } from '@/lib/utils';
interface ProfitCalculatorSheetProps {
  item: FlipItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
export function ProfitCalculatorSheet({ item, open, onOpenChange }: ProfitCalculatorSheetProps) {
  const [buyPrice, setBuyPrice] = useState(0);
  const [sellPrice, setSellPrice] = useState(0);
  const [shipping, setShipping] = useState(0);
  const [feePercent, setFeePercent] = useState(13);
  const [activePreset, setActivePreset] = useState<string | null>(null);
  useEffect(() => {
    if (item) {
      setBuyPrice(item.buyPrice);
      setSellPrice(item.sellPrice);
      setShipping(0);
      setFeePercent(13.25); // Default eBay
      setActivePreset('ebay');
    }
  }, [item]);
  const presets = [
    { id: 'ebay', label: 'eBay', fee: 13.25, icon: ShoppingBag },
    { id: 'amazon', label: 'Amazon', fee: 15.0, icon: Landmark },
    { id: 'mercari', label: 'Mercari', fee: 10.0, icon: Target },
    { id: 'local', label: 'Local', fee: 0, icon: DollarSign },
  ];
  const handlePreset = (id: string, fee: number) => {
    setFeePercent(fee);
    setActivePreset(id);
    if (id === 'ebay' || id === 'amazon') setShipping(12);
    else setShipping(0);
  };
  const marketplaceFee = sellPrice * (feePercent / 100);
  const netProfit = sellPrice - buyPrice - shipping - marketplaceFee;
  const roi = buyPrice > 0 ? (netProfit / buyPrice) * 100 : 0;
  const breakEven = (buyPrice + shipping) / (1 - feePercent / 100);
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md bg-background border-l border-border/50 flex flex-col p-0 overflow-hidden">
        <div className="p-6 space-y-6 flex-1 overflow-y-auto">
          <SheetHeader className="text-left">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-10 w-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Calculator className="h-5 w-5 text-white" />
              </div>
              <SheetTitle className="text-2xl font-black">Flip Calculator</SheetTitle>
            </div>
            <SheetDescription>
              Analyze <span className="font-bold text-foreground">{item?.title || 'item'}</span> with platform-specific fee presets.
            </SheetDescription>
          </SheetHeader>
          <section className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Platform Presets</Label>
            <div className="grid grid-cols-2 gap-2">
              {presets.map((p) => (
                <Button
                  key={p.id}
                  variant="outline"
                  className={cn(
                    "h-12 justify-start gap-2 border-border/50 hover:bg-emerald-500/5 transition-all",
                    activePreset === p.id && "border-emerald-500 bg-emerald-500/10 text-emerald-600"
                  )}
                  onClick={() => handlePreset(p.id, p.fee)}
                >
                  <p.icon className="h-4 w-4" />
                  <span className="font-bold">{p.label}</span>
                  <span className="ml-auto text-[10px] opacity-60">{p.fee}%</span>
                </Button>
              ))}
            </div>
          </section>
          <Separator className="bg-border/50" />
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Cost of Goods</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input type="number" className="pl-9 font-bold tabular-nums h-12 rounded-xl" value={buyPrice} onChange={(e) => setBuyPrice(Number(e.target.value))} />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Target Price</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input type="number" className="pl-9 font-bold tabular-nums h-12 rounded-xl" value={sellPrice} onChange={(e) => setSellPrice(Number(e.target.value))} />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Shipping Estimate</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input type="number" className="pl-9 font-bold tabular-nums h-12 rounded-xl" value={shipping} onChange={(e) => setShipping(Number(e.target.value))} />
              </div>
            </div>
            <div className="pt-4 space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Adjust Fee: {feePercent}%</Label>
              </div>
              <Slider value={[feePercent]} max={30} step={0.25} onValueChange={(v) => { setFeePercent(v[0]); setActivePreset(null); }} />
            </div>
          </div>
        </div>
        <div className="p-6 bg-secondary/30 border-t border-border/50 space-y-6">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-background border border-border/50">
            <div className="space-y-1">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1">
                Break-Even <Info className="h-3 w-3" />
              </div>
              <div className="text-lg font-black tabular-nums">${breakEven.toFixed(2)}</div>
            </div>
            <div className="text-right space-y-1">
              <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Est. Fee</div>
              <div className="text-lg font-bold text-destructive tabular-nums">-${marketplaceFee.toFixed(2)}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-600 p-5 rounded-2xl text-white shadow-xl shadow-emerald-500/20">
              <div className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">Net Profit</div>
              <div className="text-3xl font-black tabular-nums">${netProfit.toFixed(2)}</div>
            </div>
            <div className="bg-slate-950 p-5 rounded-2xl text-white">
              <div className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">ROI</div>
              <div className="text-3xl font-black tabular-nums text-emerald-400">{roi.toFixed(1)}%</div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}