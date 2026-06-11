import { create } from "zustand";

interface EmbeddingState {
  selectedEmbeddingId: number | null;

  setSelectedEmbedding: (
    id: number
  ) => void;
}

export const useEmbeddingStore =
  create<EmbeddingState>((set) => ({
    selectedEmbeddingId: null,

    setSelectedEmbedding: (id) =>
      set({
        selectedEmbeddingId: id
      })
  }));