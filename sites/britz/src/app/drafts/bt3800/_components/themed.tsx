import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { COLORS, type Color } from "./data";
import styles from "./bt3800.module.css";

type ThemedImageProps = {
  /** Path without the color suffix, e.g. asset("/drafts/bt3800/logo"). */
  name: string;
  ext?: "svg" | "png";
  color: Color;
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
};

/** A decorative asset that exists once per color; the two versions cross-fade. */
export function ThemedImage({
  name,
  ext = "svg",
  color,
  width,
  height,
  className,
  style,
}: ThemedImageProps) {
  return (
    <span className={cn(styles.themed, className)} style={style}>
      {COLORS.map((c) => (
        <Image
          key={c}
          src={`${name}-${c}.${ext}`}
          alt=""
          width={width}
          height={height}
          loading="eager"
          unoptimized
          className={cn(styles.fade, c === color && styles.shown)}
        />
      ))}
    </span>
  );
}
