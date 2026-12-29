import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { ASSETS, at, COLORS, PICTURES } from "./data";
import styles from "./screens.module.css";

type PictureProps = Omit<ComponentProps<"img">, "src" | "alt"> & {
  name: string;
  alt: string;
  /** Has a still version for reduced motion. */
  moving?: boolean;
};

export function Picture({ name, alt, moving, ...img }: PictureProps) {
  return (
    <picture>
      {moving && (
        <source
          srcSet={`${ASSETS}/${name}-still.webp`}
          media="(prefers-reduced-motion: reduce)"
        />
      )}
      <img
        src={`${ASSETS}/${name}.webp`}
        alt={alt}
        draggable={false}
        decoding="async"
        {...img}
      />
    </picture>
  );
}

type HeadphoneProps = {
  view: keyof typeof PICTURES;
  alt: string;
  className?: string;
};

/** Both colors on top of each other, so that a color change can dissolve. */
export function Headphone({ view, alt, className }: HeadphoneProps) {
  return COLORS.map((color) => (
    <Picture
      key={color}
      name={`${view}-${color}`}
      alt={alt}
      data-only={color}
      className={cn(styles.at, styles.headphone, className)}
      style={at(...PICTURES[view][color])}
    />
  ));
}
