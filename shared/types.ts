export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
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
export interface WatchlistUpdate {
  itemId: string;
  action: 'add' | 'remove' | 'toggle';
}
export interface User {
  id: string;
  name: string;
}
export interface Chat {
  id: string;
  title: string;
}
export interface ChatMessage {
  id: string;
  chatId: string;
  userId: string;
  text: string;
  ts: number;
}