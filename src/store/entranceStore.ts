import { create } from "zustand";

interface EntranceState {
  hasEntered: boolean;
  enterStore: () => void;
}

export const useEntranceStore = create<EntranceState>((set) => ({
  hasEntered: false,
  enterStore: () => set({ hasEntered: true }),
}));
