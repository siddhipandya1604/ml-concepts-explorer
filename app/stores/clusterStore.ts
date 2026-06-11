import { create } from "zustand";

interface ClusterState {
  selectedCluster: number | null;

  setSelectedCluster: (cluster: number | null) => void;
}

export const useClusterStore =
  create<ClusterState>((set) => ({
    selectedCluster: null,

    setSelectedCluster: (cluster) =>
      set({
        selectedCluster: cluster
      })
  }));