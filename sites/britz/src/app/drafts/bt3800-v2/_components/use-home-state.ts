import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  COLOR_MOTION,
  MENU_MOTION,
  parseState,
  SCREENS,
  stepMotion,
  toQuery,
  type HomeState,
  type Motion,
  type Screen,
} from "./data";

// The address bar is up to date even if React has not rendered yet.
const readUrl = () => parseState(new URLSearchParams(window.location.search));

/** Screen, color and picture live in the URL, so a link or refresh keeps them. */
export function useHomeState() {
  const state = parseState(useSearchParams());
  // No motion until something changes: opening a link must not animate.
  const [change, setChange] = useState<{ motion: Motion; from: Screen } | null>(
    null,
  );

  const show = (next: Partial<HomeState>, motion: Motion) => {
    const current = readUrl();
    window.history.replaceState(null, "", toQuery({ ...current, ...next }));
    if (!next.screen || next.screen === current.screen) {
      if (next.color) setChange({ motion, from: current.screen });
      return;
    }
    setChange({ motion, from: current.screen });
    window.scrollTo({ top: 0, behavior: "instant" });
    // The old screen turns inert, which would drop the focus.
    if (document.activeElement?.closest("[data-screen]"))
      document.getElementById("main")?.focus({ preventScroll: true });
  };

  return {
    ...state,
    motion: change?.motion,
    leaving: change?.from,
    open: (next: Partial<HomeState>) => show(next, MENU_MOTION),
    choose: (next: Partial<HomeState>) => show(next, COLOR_MOTION),
    step: (direction: 1 | -1) => {
      const { screen, color } = readUrl();
      const next = SCREENS[SCREENS.indexOf(screen) + direction];
      if (next) show({ screen: next }, stepMotion(screen, next, color));
    },
  };
}
