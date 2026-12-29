"use client";

import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";

import { useRouter } from "next/navigation";
import { useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import base from "./bt3800.module.css";
import { DIALOG_MS } from "./data";
import { fontVariables } from "./fonts";
import { SiteHeader } from "./site-header";
import { StoreDialogs, type Popup } from "./store-dialog";
import { HOME_PATH, LAST_SLIDE, SLIDE_INFO, SLIDES } from "./story-data";
import { StoryDetails } from "./story-details";
import { StoryProgress, StorySlides } from "./story-slides";
import styles from "./story.module.css";
import { useStepGestures } from "./use-step-gestures";
import { useStoryState } from "./use-story-state";

export function StoryPage() {
  const router = useRouter();
  const { slide, duration, openMenu, openSlide, step } = useStoryState();
  const [popup, setPopup] = useState<Popup | null>(null);
  const hero = useRef<HTMLDivElement>(null);

  useStepGestures(hero, (direction, source) => {
    const moved = step(direction);
    // Dragging back from the first slide returns to the product. A wheel or
    // key press does not, because leaving the page by accident is worse.
    if (!moved && direction === -1 && source === "drag") router.push(HOME_PATH);
  });

  return (
    <div
      className={cn(base.page, styles.story, fontVariables)}
      data-color="black"
      data-angle="1"
      data-slide={slide}
      style={
        {
          "--duration": `${duration}ms`,
          "--easing": "ease-out",
          "--dialog-duration": `${DIALOG_MS}ms`,
        } as CSSProperties
      }
    >
      <a href="#story" className={base.skip}>
        본문으로 건너뛰기
      </a>
      <div className={styles.scale}>
        <div className={styles.top}>
          <SiteHeader
            color="black"
            onStoryMenu={openMenu}
            onReviews={() => setPopup("reviews")}
            onCart={() => setPopup("cart")}
          />
        </div>
        <main id="story" tabIndex={-1} className={styles.main}>
          <h1 className={styles.srOnly}>BT3800 ANC Story</h1>
          <div ref={hero} className={styles.hero}>
            <StorySlides slide={slide} />
            <StoryProgress slide={slide} onSelect={openSlide} />
          </div>
          {slide === LAST_SLIDE && (
            <StoryDetails onSection={(id) => openMenu(LAST_SLIDE, id)} />
          )}
        </main>
      </div>

      <p className={styles.srOnly} role="status">
        {`${SLIDES.length}단계 중 ${slide}단계, ${SLIDE_INFO[slide].label}`}
      </p>
      <StoreDialogs popup={popup} onClose={() => setPopup(null)} />
    </div>
  );
}
