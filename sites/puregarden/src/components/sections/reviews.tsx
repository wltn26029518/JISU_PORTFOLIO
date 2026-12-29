"use client";

import Image from "next/image";
import { AutoplayToggle } from "@/components/ui/autoplay-toggle";
import { SectionTitle } from "@/components/ui/section-title";
import { useAutoplay } from "@/hooks/use-autoplay";
import { asset } from "@/lib/base-path";
import { REVIEWS, type Review } from "./review-data";
import styles from "./reviews.module.css";

// The original moves on after 0.8s, too fast to read a review.
const INTERVAL_MS = 5000;

/** The same five reviews, starting from a different one on each slide. */
const SLIDES = REVIEWS.map((_, start) => [
  ...REVIEWS.slice(start),
  ...REVIEWS.slice(0, start),
]);

export function Reviews() {
  const { index, goTo, stopped, toggleStopped, containerProps } =
    useAutoplay<HTMLDivElement>(SLIDES.length, INTERVAL_MS);

  return (
    <section id="review" className={styles.section}>
      <div className={styles.intro}>
        <SectionTitle green>Real Review</SectionTitle>
        <p className={styles.lead}>퓨어글로우 틴트 리얼리뷰</p>
      </div>
      <div className={styles.slider} {...containerProps}>
        <ArrowButton
          direction="prev"
          label="이전 리뷰"
          onClick={() => goTo(index - 1)}
        />
        <div className={styles.slides}>
          {SLIDES.map((reviews, i) => (
            <ul
              key={reviews[0].id}
              className={styles.slide}
              data-active={i === index}
              inert={i !== index}
            >
              {reviews.map((review) => (
                <ReviewCard key={review.id} {...review} />
              ))}
            </ul>
          ))}
        </div>
        <ArrowButton
          direction="next"
          label="다음 리뷰"
          onClick={() => goTo(index + 1)}
        />
        <AutoplayToggle stopped={stopped} onToggle={toggleStopped} />
      </div>
    </section>
  );
}

function ArrowButton({
  direction,
  label,
  onClick,
}: {
  direction: "prev" | "next";
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={styles.arrow}
      aria-label={label}
      onClick={onClick}
    >
      <Image
        src={asset(`/icons/${direction}.svg`)}
        alt=""
        width={62}
        height={62}
        className={styles.arrowOff}
      />
      <Image
        src={asset(`/icons/${direction}-on.svg`)}
        alt=""
        width={77}
        height={77}
        className={styles.arrowOn}
      />
    </button>
  );
}

function ReviewCard({
  image,
  photoStyle,
  option,
  lines,
  author,
  skin,
}: Review) {
  return (
    <li className={styles.card}>
      <div className={styles.photo}>
        <Image
          src={image}
          alt=""
          fill
          sizes="(width < 1024px) 80vw, 18vw"
          style={photoStyle}
        />
      </div>
      <Image
        src={asset("/icons/stars.svg")}
        alt="별점 5점 만점에 5점"
        width={171}
        height={34}
        className={styles.stars}
      />
      <p className={styles.option}>[옵션] 퓨어 글로우 틴트 {option}</p>
      <p className={styles.text}>
        {lines.map((line) => (
          <span key={line}>{line} </span>
        ))}
      </p>
      <p className={styles.author}>
        <span>{author}</span>
        <span>{skin}</span>
      </p>
    </li>
  );
}
