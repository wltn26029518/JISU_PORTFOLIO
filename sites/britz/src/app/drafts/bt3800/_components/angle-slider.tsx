import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { asset } from "@/lib/base-path";
import { cn } from "@/lib/utils";
import { ANGLE_LABELS, ANGLES, type Angle, type Color } from "./data";
import styles from "./bt3800.module.css";
import { ThemedImage } from "./themed";

const TRACK = 525;
const DRAG_THRESHOLD_PX = 3;
/** Handle centers on the 525px track: 63, 263, 463. */
const center = (angle: number) => (63 + (angle - 1) * 200) / TRACK;
/** Half of the invisible native thumb; see `.sliderInput` in the stylesheet. */
const GRAB = 62.5 / TRACK;

type AngleSliderProps = {
  color: Color;
  angle: Angle;
  onChange: (angle: Angle) => void;
};

/**
 * An invisible native range input picks the angle, so click, drag, touch and
 * arrow keys all go through one path. Pointer events only move the handle
 * smoothly while it is being dragged.
 */
export function AngleSlider({ color, angle, onChange }: AngleSliderProps) {
  // Shown until the URL (updated in a transition) catches up.
  const [draft, setDraft] = useState<Angle | null>(null);
  const [dragAt, setDragAt] = useState<number | null>(null);
  const grab = useRef<{ startX: number; offset: number } | null>(null);

  if (draft === angle) setDraft(null);
  const value = draft ?? angle;

  const pointerAt = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return (event.clientX - rect.left) / rect.width;
  };

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const distance = center(value) - pointerAt(event);
    grab.current = {
      startX: event.clientX,
      offset: Math.abs(distance) <= GRAB ? distance : 0,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!grab.current) return;
    const { startX, offset } = grab.current;
    if (dragAt === null && Math.abs(event.clientX - startX) < DRAG_THRESHOLD_PX)
      return;
    const at = pointerAt(event) + offset;
    setDragAt(Math.min(Math.max(at, center(1)), center(3)));
  };

  const endDrag = () => {
    grab.current = null;
    setDragAt(null);
  };

  return (
    <div
      className={cn(styles.slider, dragAt !== null && styles.dragging)}
      style={{ "--at": dragAt ?? center(value) } as CSSProperties}
    >
      <input
        type="range"
        name="angle"
        className={styles.sliderInput}
        min={ANGLES[0]}
        max={ANGLES[ANGLES.length - 1]}
        step={1}
        value={value}
        aria-label="보는 각도"
        aria-valuetext={ANGLE_LABELS[value]}
        onChange={(event) => {
          const next = Number(event.target.value) as Angle;
          setDraft(next);
          onChange(next);
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      />
      <ThemedImage
        name={asset("/drafts/bt3800/track")}
        color={color}
        width={525}
        height={3}
        className={styles.track}
      />
      <ThemedImage
        name={asset("/drafts/bt3800/handle")}
        color={color}
        width={64}
        height={64}
        className={styles.handle}
      />
    </div>
  );
}
