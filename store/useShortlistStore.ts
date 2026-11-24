"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { ShortlistItem } from "@/lib/types";

type ShortlistState = {
  items: ShortlistItem[];
  isOpen: boolean;
  hasHydrated: boolean;
  addItem: (item: ShortlistItem) => void;
  removeItem: (id: string) => void;
  toggleItem: (item: ShortlistItem) => void;
  clear: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  setHasHydrated: (value: boolean) => void;
};

export const useShortlistStore = create<ShortlistState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      hasHydrated: false,
      addItem: (item) => {
        if (get().items.some((existing) => existing.id === item.id)) return;
        set((state) => ({ items: [item, ...state.items] }));
      },
      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },
      toggleItem: (item) => {
        const exists = get().items.some((existing) => existing.id === item.id);
        set((state) => ({
          items: exists
            ? state.items.filter((existing) => existing.id !== item.id)
            : [item, ...state.items],
        }));
      },
      clear: () => set({ items: [] }),
      openDrawer: () => set({ isOpen: true }),
      closeDrawer: () => set({ isOpen: false }),
      setHasHydrated: (value) => set({ hasHydrated: value }),
    }),
    {
      name: "aksj-shortlist-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
