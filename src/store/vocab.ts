import { create } from "zustand";
import { persist } from "zustand/middleware";

interface VocabState {
  mastered: string[];
  fuzzy: string[];
  weak: string[];
  mark: (id: string, result: "mastered" | "fuzzy" | "weak") => void;
  reset: () => void;
}

export const useVocabStore = create<VocabState>()(
  persist(
    (set, get) => ({
      mastered: [],
      fuzzy: [],
      weak: [],
      mark(id, result) {
        set((s) => {
          const remove = (arr: string[]) => arr.filter((x) => x !== id);
          const newMastered = remove(s.mastered);
          const newFuzzy = remove(s.fuzzy);
          const newWeak = remove(s.weak);
          if (result === "mastered") newMastered.push(id);
          if (result === "fuzzy") newFuzzy.push(id);
          if (result === "weak") newWeak.push(id);
          return { mastered: newMastered, fuzzy: newFuzzy, weak: newWeak };
        });
        void get;
      },
      reset() {
        set({ mastered: [], fuzzy: [], weak: [] });
      },
    }),
    {
      name: "polylingo:v1:vocab",
      partialize: (s) => ({ mastered: s.mastered, fuzzy: s.fuzzy, weak: s.weak }),
    },
  ),
);
