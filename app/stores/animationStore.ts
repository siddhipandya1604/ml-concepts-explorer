import { create } from "zustand";

interface AnimationState {
  isPlaying: boolean;

  play: () => void;

  pause: () => void;
}

export const useAnimationStore =
  create<AnimationState>((set) => ({
    isPlaying: false,

    play: () =>
      set({
        isPlaying: true
      }),

    pause: () =>
      set({
        isPlaying: false
      })
  }));