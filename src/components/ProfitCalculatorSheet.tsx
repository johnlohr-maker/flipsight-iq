import React, { useState, useEffect } from 'react';
import { Calculator, Info, TrendingUp, DollarSign, Percent } from 'lucide-react';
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
import { FlipItem } from '@/lib/mock-flips';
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
  useEffect(() => {
    if (item) {
      setBuyPrice(item.buyPrice);
      setSellPrice(item.sellPrice);
      setShipping(0);
      setFeePercent(13); // Default eBay-style fee
    }
  }, [item]);
  const marketplaceFee = sellPrice * (feePercent / 100);
  const netProfit = sellPrice - buyPrice - shipping - marketplaceFee;
  const roi = buyPrice > 0 ? (netProfit / buyPrice) * 100 : 0;
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md bg-background border-l border-border/50 flex flex-col">
        <SheetHeader className="pb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <Calculator className="h-4 w-4 text-emerald-500" />
            </div>
            <SheetTitle>Profit Calculator</SheetTitle>
          </div>
          <SheetDescription>
            Tweak the numbers for <span className="font-semibold text-foreground">{item?.title}</span> to see real-time ROI.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 space-y-8 overflow-y-auto pr-2">
          <div className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="buyPrice" className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Cost of Goods</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="buyPrice"
                  type="number"
                  className="pl-9 h-11"
                  value={buyPrice}
                  onChange={(e) => setBuyPrice(Number(e.target.value))}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="sellPrice" className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Target Sale Price</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="sellPrice"
                  type="number"
                  className="pl-9 h-11"
                  value={sellPrice}
                  onChange={(e) => setSellPrice(Number(e.target.value))}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="shipping" className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Shipping Cost</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="shipping"
                  type="number"
                  className="pl-9 h-11"
                  value={shipping}
                  onChange={(e) => setShipping(Number(e.target.value))}
                />
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground font-bold">Marketplace Fee</Label>
              <span className="font-mono font-bold text-emerald-500">{feePercent}%</span>
            </div>
            <Slider
              value={[feePercent]}
              max={30}
              step={0.5}
              onValueChange={(v) => setFeePercent(v[0])}
            />
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Low (local)</span>
              <span>High (Amazon FBA)</span>
            </div>
          </div>
          <Separator />
          <div className="space-y-4 rounded-2xl bg-secondary/30 p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Est. Marketplace Fees</span>
              <span className="font-semibold tabular-nums text-destructive">-${marketplaceFee.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Expenses</span>
              <span className="font-semibold tabular-nums text-destructive">-${(buyPrice + shipping + marketplaceFee).toFixed(2)}</span>
            </div>
          </div>
        </div>
        <div className="mt-auto pt-6 border-t border-border/50">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-emerald-500 text-white shadow-xl shadow-emerald-500/20">
              <div className="text-[10px] uppercase font-bold opacity-80 mb-1">Net Profit</div>
              <div className="text-2xl font-black tabular-nums">${netProfit.toFixed(2)}</div>
            </div>
            <div className="p-4 rounded-2xl bg-primary text-primary-foreground border border-border shadow-lg">
              <div className="text-[10px] uppercase font-bold opacity-80 mb-1">ROI</div>
              <div className="text-2xl font-black tabular-nums">{roi.toFixed(1)}%</div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}