import { useEffect, useEffectEvent, type RefObject } from "react";
import { dragDirection } from "./data";

export type StepSource = "drag" | "wheel" | "key";

const DRAG_PX = 30;
const SWIPE_PX = 50;
/** Wheel events closer together than this belong to one gesture. */
const WHEEL_GAP_MS = 180;
/** Someone who keeps scrolling moves on again after this long. */
const WHEEL_REPEAT_MS = 900;
const WHEEL_MIN_DELTA = 4;

const NEXT_KEYS = ["ArrowDown", "ArrowRight", "PageDown"];
const PREVIOUS_KEYS = ["ArrowUp", "ArrowLeft", "PageUp"];
const NOT_DRAGGABLE = "a, button, input, dialog";

const atTop = () => window.scrollY <= 1;
const atBottom = () =>
  window.scrollY + window.innerHeight >=
  document.documentElement.scrollHeight - 2;

/**
 * Turns gestures into "next" (1) and "previous" (-1). Vertical swipes, wheel
 * and keys only count where the page has nothing left to scroll that way.
 */
export function useStepGestures(
  area: RefObject<HTMLElement | null>,
  onStep: (direction: 1 | -1, source: StepSource) => void,
) {
  const step = useEffectEvent(onStep);

  useEffect(() => {
    const element = area.current;
    if (!element) return;
    const events = new AbortController();
    const { signal } = events;
    const passive = { signal, passive: true };

    let drag: { x: number; y: number } | null = null;
    window.addEventListener(
      "pointerdown",
      (event) => {
        drag = null;
        if (event.pointerType === "touch" || event.button !== 0) return;
        if ((event.target as Element).closest(NOT_DRAGGABLE)) return;
        if (!element.contains(event.target as Element)) return;
        drag = { x: event.clientX, y: event.clientY };
      },
      { signal },
    );
    window.addEventListener(
      "pointermove",
      (event) => {
        if (!drag) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < DRAG_PX) return;
        const direction = dragDirection(dx, dy);
        drag = null;
        window.getSelection()?.removeAllRanges();
        step(direction, "drag");
      },
      { signal },
    );
    for (const type of ["pointerup", "pointercancel"] as const) {
      window.addEventListener(type, () => (drag = null), { signal });
    }

    let swipe: { x: number; y: number; top: boolean; bottom: boolean } | null =
      null;
    window.addEventListener(
      "touchstart",
      (event) => {
        const inDialog = (event.target as Element).closest("dialog");
        const zoomed = (window.visualViewport?.scale ?? 1) > 1.01;
        const [touch] = event.touches;
        swipe =
          event.touches.length === 1 && !inDialog && !zoomed
            ? {
                x: touch.clientX,
                y: touch.clientY,
                top: atTop(),
                bottom: atBottom(),
              }
            : null;
      },
      passive,
    );
    window.addEventListener(
      "touchend",
      (event) => {
        if (!swipe) return;
        const [touch] = event.changedTouches;
        const dx = touch.clientX - swipe.x;
        const dy = touch.clientY - swipe.y;
        const sideways = Math.abs(dx) > Math.abs(dy);
        if (Math.max(Math.abs(dx), Math.abs(dy)) >= SWIPE_PX) {
          const direction = dragDirection(dx, dy);
          // Up and down also scroll, so they only count at the ends.
          const free = direction === 1 ? swipe.bottom : swipe.top;
          if (sideways || free) step(direction, "drag");
        }
        swipe = null;
      },
      passive,
    );

    let lastWheel = -Infinity;
    let lastStep = -Infinity;
    let wheel = { top: false, bottom: false };
    window.addEventListener(
      "wheel",
      (event) => {
        const isNew = event.timeStamp - lastWheel > WHEEL_GAP_MS;
        lastWheel = event.timeStamp;
        const isRepeat = event.timeStamp - lastStep > WHEEL_REPEAT_MS;
        // Where the gesture began: scrolling up to the top must not also leave.
        if (isNew) wheel = { top: atTop(), bottom: atBottom() };
        if (event.ctrlKey || Math.abs(event.deltaY) < WHEEL_MIN_DELTA) return;
        if (!isNew && !isRepeat) return;
        if (document.querySelector("dialog[open]")) return;
        const goNext = event.deltaY > 0 && wheel.bottom && atBottom();
        const goBack = event.deltaY < 0 && wheel.top && atTop();
        if (!goNext && !goBack) return;
        lastStep = event.timeStamp;
        step(goNext ? 1 : -1, "wheel");
      },
      passive,
    );

    window.addEventListener(
      "keydown",
      (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
          return;
        if (document.querySelector("dialog[open]")) return;
        if (NEXT_KEYS.includes(event.key) && atBottom()) step(1, "key");
        if (PREVIOUS_KEYS.includes(event.key) && atTop()) step(-1, "key");
      },
      { signal },
    );

    return () => events.abort();
  }, [area]);
}
