import Image from "next/image";
import { asset } from "@/lib/base-path";
import { cn } from "@/lib/utils";
import { COLOR_LABELS, type Color } from "./data";
import styles from "./bt3800.module.css";

type ColorSwatchesProps = { color: Color; onSelect: (color: Color) => void };

export function ColorSwatches({ color, onSelect }: ColorSwatchesProps) {
  return (
    <div className={styles.swatches} role="group" aria-label="색상">
      <button
        type="button"
        className={styles.swatch}
        aria-label={COLOR_LABELS.black}
        aria-pressed={color === "black"}
        onClick={() => onSelect("black")}
      >
        <span
          className={cn(
            styles.ring,
            styles.fade,
            color === "black" && styles.shown,
          )}
        />
        <span className={cn(styles.thumb, styles.thumbBlack)}>
          <Image
            src={asset("/drafts/bt3800/headphone-black-1.png")}
            alt=""
            fill
            sizes="160px"
          />
        </span>
      </button>
      <button
        type="button"
        className={styles.swatch}
        aria-label={COLOR_LABELS.white}
        aria-pressed={color === "white"}
        onClick={() => onSelect("white")}
      >
        <span
          className={cn(
            styles.ring,
            styles.fade,
            color === "white" && styles.shown,
          )}
        />
        <span className={cn(styles.thumb, styles.thumbWhite)}>
          <Image
            src={asset("/drafts/bt3800/thumb-white.png")}
            alt=""
            fill
            sizes="266px"
          />
        </span>
      </button>
    </div>
  );
}
