import { create } from 'zustand';
import { FlipItem } from '@shared/types';
import { api } from '@/lib/api-client';
interface WatchlistState {
  items: FlipItem[];
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  searchQuery: string;
  initialize: () => Promise<void>;
  toggleItem: (item: FlipItem) => Promise<void>;
  setSearchQuery: (query: string) => void;
  resetError: () => void;
}
export const useWatchlistStore = create<WatchlistState>((set, get) => ({
  items: [],
  isLoading: false,
  isInitialized: false,
  error: null,
  searchQuery: '',
  setSearchQuery: (query: string) => set({ searchQuery: query }),
  resetError: () => set({ error: null }),
  initialize: async () => {
    // Only skip if already initialized AND not currently loading
    if (get().isInitialized && !get().error) return;
    if (get().isLoading) return;
    set({ isLoading: true, error: null });
    try {
      const data = await api<FlipItem[]>('/api/watchlist');
      set({ items: data, isLoading: false, isInitialized: true, error: null });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to sync watchlist';
      console.error('Watchlist Sync Error:', message);
      set({ 
        isLoading: false, 
        isInitialized: false, // Allow retry since it failed
        error: message 
      });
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
      console.error('Watchlist Toggle Network Failure:', error);
      // Rollback on failure to maintain consistency with backend
      set({ items: currentItems });
    }
  },
}));