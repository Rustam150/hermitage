"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX = 8;

type RecentlyViewedState = {
  ids: string[];
  add: (id: string) => void;
};

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      ids: [],
      add: (id) => {
        const filtered = get().ids.filter((x) => x !== id);
        set({ ids: [id, ...filtered].slice(0, MAX) });
      },
    }),
    { name: "hermitage-recent" }
  )
);
