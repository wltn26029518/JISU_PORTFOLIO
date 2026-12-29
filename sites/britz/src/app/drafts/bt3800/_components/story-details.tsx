import { useEffect, useRef, useState, type CSSProperties } from "react";
import { asset } from "@/lib/base-path";
import { cn } from "@/lib/utils";
import {
  LAST_SLIDE,
  SECTIONS,
  STATS,
  storyQuery,
  type SectionId,
} from "./story-data";
import styles from "./story.module.css";
import { StoryPicture } from "./story-picture";

type StoryDetailsProps = { onSection: (id: SectionId) => void };

/** The long Sound/Specs part below the last slide. */
export function StoryDetails({ onSection }: StoryDetailsProps) {
  return (
    <div className={styles.details}>
      <FlowingText />
      <Stats />
      {SECTIONS.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className={styles.section}
          aria-labelledby={`${section.id}-title`}
          style={
            {
              "--x": section.x,
              "--y": section.y,
              "--bar": section.bar / 601,
            } as CSSProperties
          }
        >
          <ul className={styles.list}>
            {SECTIONS.map(({ id, name }) => (
              <li key={id}>
                {id === section.id ? (
                  <h2 id={`${id}-title`}>{name}</h2>
                ) : (
                  <a
                    href={storyQuery(LAST_SLIDE, id)}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey)
                        return;
                      event.preventDefault();
                      onSection(id);
                    }}
                  >
                    {name}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <span className={styles.bar} aria-hidden />
          <figure className={styles.figure}>
            <StoryPicture
              src={asset(`/drafts/bt3800/${section.id}.webp`)}
              still={asset(`/drafts/bt3800/${section.id}-still.webp`)}
              alt=""
              width={515}
              height={538}
              loading="lazy"
            />
            <figcaption>
              {section.caption.map((part, i) =>
                i % 2 === 0 ? <strong key={i}>{part}</strong> : part,
              )}
            </figcaption>
          </figure>
        </section>
      ))}
    </div>
  );
}

function FlowingText() {
  return (
    <div className={styles.flowing} aria-hidden="true" translate="no">
      <div className={styles.flowingTrack}>
        {/* Three make up one 1920px loop; the rest fill wide windows. */}
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i}>
            <strong>BT3800</strong> ANC
          </span>
        ))}
      </div>
    </div>
  );
}

function Stats() {
  const ref = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      observer.disconnect();
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={ref} className={cn(styles.stats, seen && styles.counting)}>
      {STATS.map(({ values, pause, unit, unitRest, label }) => (
        <li key={label}>
          <span className={styles.srOnly}>
            {values.at(-1)}
            {unit}
            {unitRest}
          </span>
          <span className={styles.digits} aria-hidden>
            <span
              style={
                {
                  "--pause": pause,
                  "--last": values.length - 1,
                } as CSSProperties
              }
            >
              {values.map((value) => (
                <span key={value}>{value}</span>
              ))}
            </span>
          </span>
          <span className={styles.unit} aria-hidden>
            {unitRest ? (
              <>
                <em>{unit}</em> {unitRest}
              </>
            ) : (
              ` ${unit}`
            )}
          </span>
          <span className={styles.statLabel}>{label}</span>
        </li>
      ))}
    </ul>
  );
}
