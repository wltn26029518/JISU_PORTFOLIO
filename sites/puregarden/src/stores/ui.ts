import { create } from "zustand";

export type PanelName = "menu" | "cart";

type UiState = {
  panel: PanelName | null;
  /** The cart slides in after adding a product and fades in from the header. */
  cartEntry: "fade" | "slide";
  notice: { id: number; text: string } | null;
  openMenu: () => void;
  openCart: (entry: "fade" | "slide") => void;
  closePanel: () => void;
  showNotice: (text: string) => void;
  clearNotice: () => void;
};

export const useUi = create<UiState>()((set) => ({
  panel: null,
  cartEntry: "fade",
  notice: null,
  openMenu: () => set({ panel: "menu", notice: null }),
  openCart: (cartEntry) => set({ panel: "cart", cartEntry, notice: null }),
  closePanel: () => set({ panel: null, notice: null }),
  showNotice: (text) =>
    set(({ notice }) => ({ notice: { id: (notice?.id ?? 0) + 1, text } })),
  clearNotice: () => set({ notice: null }),
}));

/** For buttons whose screen is not designed yet. */
export const showComingSoon = () =>
  useUi.getState().showNotice("준비 중입니다");
