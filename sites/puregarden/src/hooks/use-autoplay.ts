import { useEffect, useRef, useState, type FocusEvent } from "react";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useUi } from "@/stores/ui";

/**
 * Moves through slides in a loop. Stops while the pointer or focus is on the
 * slides, a panel is open, the slides are off screen, or motion is reduced.
 */
export function useAutoplay<T extends HTMLElement>(
  count: number,
  /** Time between slides, including the fade. */
  intervalMs: number,
  isReady: (index: number) => boolean = () => true,
) {
  const ref = useRef<T>(null);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const visible = useInView(ref);
  const [stopped, setStopped] = useState(false);
  const panelOpen = useUi((state) => state.panel !== null);
  const reducedMotion = useReducedMotion();

  const next = (index + 1) % count;
  const playing =
    visible &&
    !hovered &&
    !focused &&
    !stopped &&
    !panelOpen &&
    !reducedMotion &&
    isReady(next);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex(next), intervalMs);
    return () => clearTimeout(timer);
  }, [playing, next, intervalMs]);

  return {
    index,
    goTo: (target: number) => setIndex((target + count) % count),
    stopped,
    toggleStopped: () => setStopped((value) => !value),
    containerProps: {
      ref,
      // Touch has no hover, and would otherwise stay "hovered" after a tap.
      onPointerEnter: (event: { pointerType: string }) =>
        setHovered(event.pointerType === "mouse"),
      onPointerLeave: () => setHovered(false),
      onFocus: () => setFocused(true),
      onBlur: (event: FocusEvent<T>) =>
        setFocused(event.currentTarget.contains(event.relatedTarget)),
    },
  };
}
