import { create } from "zustand";
import type { Digit } from "@/app/types";

interface DigitState {
  digits: Digit[];
  selectedDigitId: number | null;
  isLoading: boolean;
  error: string | null;
  setDigits: (digits: Digit[]) => void;
  setSelectedDigit: (id: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  getSelectedDigit: () => Digit | undefined;
}

export const useDigitStore = create<DigitState>((set, get) => ({
  digits: [],
  selectedDigitId: null,
  isLoading: false,
  error: null,

  setDigits: (digits) => set({ digits }),

  setSelectedDigit: (id) => set({ selectedDigitId: id }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  getSelectedDigit: () => {
    const { digits, selectedDigitId } = get();
    if (selectedDigitId === null) return undefined;
    return digits.find((digit) => digit.id === selectedDigitId);
  },
}));
