"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { asset } from "@/lib/base-path";
import styles from "./texture.module.css";

const VIDEOS = [
  {
    name: "시중 그릭 요거트",
    src: "/videos/regular.mp4",
    poster: "/images/regular-poster.webp",
    description: "숟가락에서 묽게 흘러내리는 요거트",
  },
  {
    name: "그릭톡 그릭 요거트",
    src: "/videos/greektok.mp4",
    poster: "/images/greektok-poster.webp",
    description: "숟가락에서 덩어리째 꾸덕하게 떨어지는 요거트",
  },
] as const;

/** Two silent loops, side by side so the textures can be compared. */
export function TextureVideos() {
  const ref = useRef<HTMLDivElement>(null);
  const [choice, setChoice] = useState<"play" | "stop">();
  const inView = useInView(ref);
  const reducedMotion = useReducedMotion();
  const wanted = choice ? choice === "play" : !reducedMotion;
  const playing = inView && wanted;

  useEffect(() => {
    for (const video of ref.current?.querySelectorAll("video") ?? []) {
      // If the browser refuses to play, the still picture simply stays.
      if (playing) video.play().catch(() => {});
      else video.pause();
    }
  }, [playing]);

  return (
    <div ref={ref} className={styles.videos}>
      {VIDEOS.map(({ name, src, poster, description }) => (
        <figure key={name} className={styles.figure}>
          <video
            src={asset(src)}
            poster={asset(poster)}
            aria-label={description}
            className={styles.video}
            muted
            loop
            playsInline
            preload="none"
          />
          <figcaption className={styles.caption}>{name}</figcaption>
        </figure>
      ))}
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setChoice(wanted ? "stop" : "play")}
      >
        {wanted ? "영상 멈추기" : "영상 재생"}
      </button>
    </div>
  );
}
