import { useState } from "react";
import { cn } from "@/lib/utils";
import { at, FEATURES, type FeatureId } from "./data";
import { Picture } from "./picture";
import styles from "./screens.module.css";

type FeaturesScreenProps = {
  feature: FeatureId;
  onSelect: (feature: FeatureId) => void;
};

/** Where the names start in the frame. */
const TOPS = [248.9, 378.9, 508.9, 638.9, 768.8];

export function FeaturesScreen({ feature, onSelect }: FeaturesScreenProps) {
  // The picture to dissolve from. The others are not loaded until asked for.
  const [previous, setPrevious] = useState<FeatureId | null>(null);
  const current = FEATURES.find((f) => f.id === feature)!;

  return (
    <div className={`${styles.frame} ${styles.features}`}>
      <h2 className={styles.srOnly}>기능 자세히 보기</h2>
      <div className={styles.tabs}>
        {FEATURES.map(({ id, name }, i) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === feature}
            className={cn(styles.at, styles.tab)}
            style={at(471, TOPS[i])}
            onClick={() => {
              if (id === feature) return;
              setPrevious(feature);
              onSelect(id);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <span
        className={cn(styles.at, styles.bar)}
        style={at(872.8, 117, 6, 833.8)}
        aria-hidden
      >
        <span style={at(0, 0, 6, current.bar)} />
      </span>
      <div
        className={cn(styles.at, styles.shots)}
        style={at(1061.8, 118, 714.8, 745.8)}
      >
        {FEATURES.filter(({ id }) => id === feature || id === previous).map(
          ({ id, alt }) => (
            <Picture
              key={id}
              moving
              name={id}
              alt={id === feature ? alt : ""}
              className={cn(id === feature && previous && styles.arriving)}
            />
          ),
        )}
      </div>
      <p
        className={cn(styles.at, styles.caption)}
        style={at(1436, 883.8)}
        aria-live="polite"
      >
        {current.caption.map((part, i) =>
          i % 2 ? part : <strong key={part}>{part}</strong>,
        )}
      </p>
    </div>
  );
}
