"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoritesState = {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const { ids } = get();
        set({
          ids: ids.includes(id)
            ? ids.filter((x) => x !== id)
            : [...ids, id],
        });
      },
      has: (id) => get().ids.includes(id),
    }),
    { name: "hermitage-favorites" }
  )
);
