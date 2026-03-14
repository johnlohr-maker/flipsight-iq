import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { FlipItem } from '@/lib/mock-flips';
interface WatchlistState {
  items: FlipItem[];
  addItem: (item: FlipItem) => void;
  removeItem: (id: string) => void;
  toggleItem: (item: FlipItem) => void;
}
export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const currentItems = get().items;
        if (!currentItems.find((i) => i.id === item.id)) {
          set({ items: [...currentItems, item] });
        }
      },
      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) });
      },
      toggleItem: (item) => {
        const currentItems = get().items;
        const exists = currentItems.find((i) => i.id === item.id);
        if (exists) {
          get().removeItem(item.id);
        } else {
          get().addItem(item);
        }
      },
    }),
    {
      name: 'flipfinder-watchlist',
      storage: createJSONStorage(() => localStorage),
    }
  )
);