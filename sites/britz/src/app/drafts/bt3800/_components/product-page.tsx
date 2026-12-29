"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { AngleSlider } from "./angle-slider";
import styles from "./bt3800.module.css";
import { ColorSwatches } from "./color-swatches";
import { DIALOG_MS, SPECS } from "./data";
import { fontVariables } from "./fonts";
import { ProductVisual } from "./product-visual";
import { SiteHeader } from "./site-header";
import { StoreDialogs, type Popup } from "./store-dialog";
import { STORY_PATH } from "./story-data";
import { useProductState } from "./use-product-state";
import { useStepGestures } from "./use-step-gestures";

export function ProductPage() {
  const router = useRouter();
  const { color, angle, motion, setColor, setAngle, resetAngle } =
    useProductState();
  const [popup, setPopup] = useState<Popup | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  // Dragging up, or anywhere along the bottom, goes on to the Story screen.
  useStepGestures(
    stage,
    (direction) => {
      if (direction === 1) router.push(STORY_PATH);
    },
    { mouseOnly: true },
  );

  return (
    <div
      className={cn(styles.page, fontVariables)}
      data-color={color}
      data-angle={angle}
      style={
        {
          "--duration": `${motion.duration}ms`,
          "--easing": motion.easing,
          "--dialog-duration": `${DIALOG_MS}ms`,
        } as CSSProperties
      }
    >
      <a href="#product" className={styles.skip}>
        본문으로 건너뛰기
      </a>
      <div ref={stage} className={styles.stage}>
        <SiteHeader
          color={color}
          onLogo={resetAngle}
          onReviews={() => setPopup("reviews")}
          onCart={() => setPopup("cart")}
        />
        <main id="product" tabIndex={-1} className={styles.main}>
          <ProductVisual color={color} angle={angle} />
          <ColorSwatches color={color} onSelect={setColor} />
          <AngleSlider color={color} angle={angle} onChange={setAngle} />
          <div className={styles.copy} data-selectable>
            <h1 className={styles.title} translate="no">
              BT3800 ANC
            </h1>
            <p className={styles.subtitle}>블루투스 노이즈 캔슬링 헤드폰</p>
            <ul className={styles.specs}>
              {SPECS.map((spec) => (
                <li key={spec.value}>
                  <strong>{spec.value}</strong>
                  <span>{spec.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </div>

      <StoreDialogs popup={popup} onClose={() => setPopup(null)} />
    </div>
  );
}
