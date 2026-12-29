"use client";

import { useEffect, useRef, useState } from "react";
import { AutoplayToggle } from "@/components/ui/autoplay-toggle";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { asset } from "@/lib/base-path";
import { useUi } from "@/stores/ui";
import styles from "./brand-story.module.css";

/** Silent loop over the photo, which is its first frame. */
export function StoryVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [stopped, setStopped] = useState(false);
  const inView = useInView(ref);
  const reducedMotion = useReducedMotion();
  const panelOpen = useUi((state) => state.panel !== null);
  const playing = inView && !stopped && !reducedMotion && !panelOpen;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (playing) {
      // If the browser refuses to play, the photo simply stays.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [playing]);

  return (
    <>
      <video
        ref={ref}
        src={asset("/videos/brand-story.mp4")}
        className={styles.video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
      />
      <AutoplayToggle
        label="영상"
        stopped={stopped}
        onToggle={() => setStopped((value) => !value)}
      />
    </>
  );
}
