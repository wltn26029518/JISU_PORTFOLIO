import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import {
  ANGLE_LABELS,
  ANGLES,
  COLOR_LABELS,
  COLORS,
  SHOTS,
  type ProductState,
} from "./data";
import styles from "./bt3800.module.css";

const BASE = SHOTS.black[1];

export function ProductVisual({ color, angle }: ProductState) {
  const shot = SHOTS[color][angle];
  // Unitless Figma px; the stylesheet multiplies them by the current scale.
  const placement = {
    "--dx": shot.x - BASE.x,
    "--dy": shot.y - BASE.y,
    "--scale": shot.size / BASE.size,
  } as CSSProperties;

  return (
    <div className={styles.visual}>
      <p className={styles.wordmark} aria-hidden="true" translate="no">
        BRITZ
      </p>
      <div className={styles.shots} style={placement}>
        {COLORS.flatMap((c) =>
          ANGLES.map((a) => {
            const active = c === color && a === angle;
            return (
              <Image
                key={`${c}-${a}`}
                src={SHOTS[c][a].src}
                alt={
                  active
                    ? `BT3800 ANC ${COLOR_LABELS[c]}, ${ANGLE_LABELS[a]}`
                    : ""
                }
                aria-hidden={!active}
                fill
                // Source files are wider than the box, so ask for a larger one.
                sizes="(min-width: 1200px) 1072px, 160vw"
                loading="eager"
                fetchPriority={active ? "high" : "low"}
                draggable={false}
                className={cn(styles.fade, active && styles.shown)}
              />
            );
          }),
        )}
      </div>
    </div>
  );
}
