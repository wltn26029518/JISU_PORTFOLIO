import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  DRAG_MS,
  LAST_SLIDE,
  MENU_MS,
  parseSlide,
  SECTIONS,
  storyQuery,
  type SectionId,
  type Slide,
} from "./story-data";

const scrollToSection = (id: SectionId, behavior: ScrollBehavior) =>
  document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });

/** The slide lives in the URL, so a link or refresh keeps the screen. */
export function useStoryState() {
  const slide = parseSlide(useSearchParams());
  const [duration, setDuration] = useState(DRAG_MS);
  // The section to scroll to once its slide is on the page.
  const target = useRef<SectionId | null>(null);
  const [request, setRequest] = useState(0);

  useEffect(() => {
    // The content is streamed in, so the browser may have missed the #section.
    const section = SECTIONS.find((s) => `#${s.id}` === window.location.hash);
    if (section) scrollToSection(section.id, "instant");
  }, []);

  useEffect(() => {
    if (slide !== LAST_SLIDE || !target.current) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollToSection(target.current, reduced ? "instant" : "smooth");
    target.current = null;
  }, [slide, request]);

  const show = (next: Slide, ms: number, section?: SectionId) => {
    setDuration(ms);
    window.history.replaceState(null, "", storyQuery(next, section));
    target.current = section ?? null;
    if (section) setRequest((n) => n + 1);
    else window.scrollTo({ top: 0, behavior: "instant" });
  };

  return {
    slide,
    duration,
    openMenu: (next: Slide, section?: SectionId) =>
      show(next, MENU_MS, section),
    openSlide: (next: Slide) => show(next, DRAG_MS),
    /** Returns false when there is no slide in that direction. */
    step: (direction: 1 | -1) => {
      // The address bar is up to date even if React has not rendered yet.
      const from = parseSlide(new URLSearchParams(window.location.search));
      const next = from + direction;
      if (next < 1 || next > LAST_SLIDE) return false;
      show(next as Slide, DRAG_MS);
      return true;
    },
  };
}
