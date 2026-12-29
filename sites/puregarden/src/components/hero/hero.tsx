"use client";

import Image from "next/image";
import { useState } from "react";
import { AutoplayToggle } from "@/components/ui/autoplay-toggle";
import { useAutoplay } from "@/hooks/use-autoplay";
import { HERO_SLIDES } from "./hero-slides";
import styles from "./hero.module.css";
import { SiteHeader } from "./site-header";

// The original moves on after 0.8s, too fast to read the text.
const INTERVAL_MS = 3000;

export function Hero() {
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(new Set());
  const { index, goTo, stopped, toggleStopped, containerProps } =
    useAutoplay<HTMLElement>(HERO_SLIDES.length, INTERVAL_MS, (slide) =>
      loaded.has(slide),
    );
  const current = HERO_SLIDES[index];

  return (
    <section className={styles.hero} aria-label="대표 화면" {...containerProps}>
      <SiteHeader />

      <div className={styles.photos}>
        {HERO_SLIDES.map((slide, i) => (
          <Image
            key={slide.image}
            src={slide.image}
            alt={slide.alt}
            fill
            sizes="100vw"
            preload={i === 0}
            loading={i === 0 ? undefined : "eager"}
            fetchPriority={i === 0 ? "high" : "low"}
            aria-hidden={i !== index}
            data-active={i === index}
            className={styles.photo}
            onLoad={() => setLoaded((done) => new Set(done).add(i))}
          />
        ))}
      </div>

      <div className={styles.content}>
        <div
          className={styles.glow}
          style={{ backgroundColor: current.glow }}
          aria-hidden
        />
        <h1 className={styles.title} translate="no">
          Pure <br />
          Glow Tint
        </h1>
        <div className={styles.captions}>
          {HERO_SLIDES.map((slide, i) => (
            <p
              key={slide.caption}
              className={styles.caption}
              aria-hidden={i !== index}
              data-active={i === index}
              data-large={slide.large}
            >
              {slide.caption}
            </p>
          ))}
        </div>
        <a href={current.target} className={styles.more}>
          자세히 보기
        </a>
      </div>

      <div className={styles.dots} role="group" aria-label="대표 화면 고르기">
        {HERO_SLIDES.map((slide, i) => (
          <button
            key={slide.image}
            type="button"
            className={styles.dot}
            aria-label={`${i + 1}번째 화면`}
            aria-current={i === index}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
      <AutoplayToggle stopped={stopped} onToggle={toggleStopped} />
    </section>
  );
}
