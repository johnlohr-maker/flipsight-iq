import { create } from 'zustand';
import { FlipItem } from '@shared/types';
import { api } from '@/lib/api-client';
interface WatchlistState {
  items: FlipItem[];
  isLoading: boolean;
  isInitialized: boolean;
  searchQuery: string;
  initialize: () => Promise<void>;
  toggleItem: (item: FlipItem) => Promise<void>;
  setSearchQuery: (query: string) => void;
}
export const useWatchlistStore = create<WatchlistState>((set, get) => ({
  items: [],
  isLoading: false,
  isInitialized: false,
  searchQuery: '',
  setSearchQuery: (query: string) => set({ searchQuery: query }),
  initialize: async () => {
    // Prevent redundant initialization if already loading or already fetched
    if (get().isLoading || get().isInitialized) return;
    set({ isLoading: true });
    try {
      const data = await api<FlipItem[]>('/api/watchlist');
      set({ items: data, isLoading: false, isInitialized: true });
    } catch (error) {
      console.error('Failed to initialize watchlist:', error);
      set({ isLoading: false });
    }
  },
  toggleItem: async (item: FlipItem) => {
    const currentItems = get().items;
    const isCurrentlyWatched = !!currentItems.find(i => i.id === item.id);
    // Optimistic Update
    if (isCurrentlyWatched) {
      set({ items: currentItems.filter(i => i.id !== item.id) });
    } else {
      set({ items: [...currentItems, item] });
    }
    try {
      await api('/api/watchlist/toggle', {
        method: 'POST',
        body: JSON.stringify({ itemId: item.id })
      });
    } catch (error) {
      console.error('Failed to toggle watchlist item:', error);
      // Rollback on failure
      set({ items: currentItems });
    }
  },
}));