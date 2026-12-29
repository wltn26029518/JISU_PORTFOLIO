import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { SLIDE_INFO, SLIDES, type Slide } from "./story-data";
import styles from "./story.module.css";
import { StoryPicture } from "./story-picture";

const BAR = 826;

/** Every slide covers the ones before it, so changing one is a cross-fade. */
export function StorySlides({ slide }: { slide: Slide }) {
  return SLIDES.map((s) => {
    const { src, still, label, x, y, width, height } = SLIDE_INFO[s];
    const active = s === slide;
    return (
      <div
        key={s}
        className={cn(styles.slide, s <= slide && styles.shown)}
        data-slide={s}
        aria-hidden={!active}
        style={
          { "--x": x, "--y": y, "--w": width, "--h": height } as CSSProperties
        }
      >
        <StoryPicture
          // Turning starts from its first frame when the slide opens.
          src={active || !still ? src : still}
          still={still}
          alt={active ? `BT3800 ANC, ${label}` : ""}
          width={Math.round(width)}
          height={Math.round(height)}
          fetchPriority={active ? "high" : "low"}
        />
      </div>
    );
  });
}

type StoryProgressProps = { slide: Slide; onSelect: (slide: Slide) => void };

/** The bar on the right, also usable without dragging. */
export function StoryProgress({ slide, onSelect }: StoryProgressProps) {
  return (
    <nav className={styles.progress} aria-label="Story 단계">
      <span
        className={styles.mark}
        style={{ "--mark": SLIDE_INFO[slide].mark / BAR } as CSSProperties}
      />
      {SLIDES.map((s) => (
        <button
          key={s}
          type="button"
          aria-label={`${s}단계, ${SLIDE_INFO[s].label}`}
          aria-current={s === slide ? "step" : undefined}
          onClick={() => onSelect(s)}
        />
      ))}
    </nav>
  );
}
