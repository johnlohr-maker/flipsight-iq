export interface FlipItem {
  id: string;
  title: string;
  source: string;
  destination: string;
  buyPrice: number;
  sellPrice: number;
  estimatedFees: number;
  roi: number;
  imageUrl: string;
  category: string;
}
export const MOCK_FLIPS: FlipItem[] = [
  {
    id: "1",
    title: "Vintage Canon AE-1 Film Camera",
    source: "Thrift Store",
    destination: "eBay",
    buyPrice: 45,
    sellPrice: 185,
    estimatedFees: 24.5,
    roi: 256.7,
    imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=60",
    category: "Electronics"
  },
  {
    id: "2",
    title: "Air Jordan 1 Retro High",
    source: "Facebook Marketplace",
    destination: "StockX",
    buyPrice: 120,
    sellPrice: 310,
    estimatedFees: 38.2,
    roi: 126.5,
    imageUrl: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=60",
    category: "Footwear"
  },
  {
    id: "3",
    title: "Herman Miller Aeron Chair",
    source: "Estate Sale",
    destination: "Local Pickup",
    buyPrice: 150,
    sellPrice: 550,
    estimatedFees: 0,
    roi: 266.7,
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&auto=format&fit=crop&q=60",
    category: "Furniture"
  },
  {
    id: "4",
    title: "Pokemon TCG Base Set Booster",
    source: "Yard Sale",
    destination: "TCGPlayer",
    buyPrice: 5,
    sellPrice: 450,
    estimatedFees: 58.5,
    roi: 7730.0,
    imageUrl: "https://images.unsplash.com/photo-1613770579977-fa5e365bb44e?w=800&auto=format&fit=crop&q=60",
    category: "Collectibles"
  },
  {
    id: "5",
    title: "Sony WH-1000XM4 Headphones",
    source: "Open Box Liquidation",
    destination: "Amazon",
    buyPrice: 140,
    sellPrice: 245,
    estimatedFees: 36.75,
    roi: 48.7,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60",
    category: "Electronics"
  },
  {
    id: "6",
    title: "Cast Iron Skillet Set (Vintage)",
    source: "Antique Mall",
    destination: "Etsy",
    buyPrice: 30,
    sellPrice: 120,
    estimatedFees: 18.0,
    roi: 240.0,
    imageUrl: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=800&auto=format&fit=crop&q=60",
    category: "Kitchen"
  }
];