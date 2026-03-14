import { IndexedEntity } from "./core-utils";
import type { User, Chat, ChatMessage, FlipItem } from "@shared/types";
import { MOCK_CHAT_MESSAGES, MOCK_CHATS, MOCK_USERS } from "@shared/mock-data";
// Seed data for Flips
const SEED_FLIPS: FlipItem[] = [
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
export class FlipEntity extends IndexedEntity<FlipItem> {
  static readonly entityName = "flip";
  static readonly indexName = "flips";
  static readonly initialState: FlipItem = { 
    id: "", title: "", source: "", destination: "", buyPrice: 0, 
    sellPrice: 0, estimatedFees: 0, roi: 0, imageUrl: "", category: "" 
  };
  static seedData = SEED_FLIPS;
}
export interface WatchlistState {
  id: string; // User ID
  itemIds: string[];
}
export class WatchlistEntity extends IndexedEntity<WatchlistState> {
  static readonly entityName = "watchlist";
  static readonly indexName = "watchlists";
  static readonly initialState: WatchlistState = { id: "default", itemIds: [] };
  async toggle(itemId: string): Promise<string[]> {
    const next = await this.mutate(s => {
      const exists = s.itemIds.includes(itemId);
      const itemIds = exists 
        ? s.itemIds.filter(id => id !== itemId) 
        : [...s.itemIds, itemId];
      return { ...s, itemIds };
    });
    return next.itemIds;
  }
}
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = { id: "", name: "" };
  static seedData = MOCK_USERS;
}
export type ChatBoardState = Chat & { messages: ChatMessage[] };
const SEED_CHAT_BOARDS: ChatBoardState[] = MOCK_CHATS.map(c => ({
  ...c,
  messages: MOCK_CHAT_MESSAGES.filter(m => m.chatId === c.id),
}));
export class ChatBoardEntity extends IndexedEntity<ChatBoardState> {
  static readonly entityName = "chat";
  static readonly indexName = "chats";
  static readonly initialState: ChatBoardState = { id: "", title: "", messages: [] };
  static seedData = SEED_CHAT_BOARDS;
  async listMessages(): Promise<ChatMessage[]> {
    const { messages } = await this.getState();
    return messages;
  }
  async sendMessage(userId: string, text: string): Promise<ChatMessage> {
    const msg: ChatMessage = { id: crypto.randomUUID(), chatId: this.id, userId, text, ts: Date.now() };
    await this.mutate(s => ({ ...s, messages: [...s.messages, msg] }));
    return msg;
  }
}