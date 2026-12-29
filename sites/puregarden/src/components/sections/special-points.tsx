"use client";

import Image from "next/image";
import { SectionTitle } from "@/components/ui/section-title";
import { asset } from "@/lib/base-path";
import { showComingSoon } from "@/stores/ui";
import styles from "./special-points.module.css";

const POINTS = [
  {
    number: "Point 01",
    image: asset("/images/point-1.webp"),
    alt: "빨간 과일 위에 놓인 틴트",
    title: "맑게 차오르는 생과일 과즙 컬러",
    lines: ["텁텁함 없이 맑게 물드는", "생생한 리얼 과즙 발색"],
  },
  {
    number: "Point 02",
    image: asset("/images/point-2.webp"),
    alt: "맑게 흘러내리는 붉은 틴트 방울",
    title: "끈적임 없는 리얼 과즙 유리알광",
    lines: ["덧발라도 답답함 없는", "유리알 수분 코팅 포뮬러"],
  },
  {
    number: "Point 03",
    image: asset("/images/point-3.webp"),
    alt: "밝은 배경에 세워 둔 틴트",
    title: "지워짐 없이 촉촉한 24시간 롱래스팅",
    lines: [
      "첫 발색 그대로 투명하게 밀착되어",
      "하루 종일 편안한 롱래스팅 보습",
    ],
  },
];

export function SpecialPoints() {
  return (
    <section>
      <div className={styles.intro}>
        <SectionTitle green>Special Point</SectionTitle>
        <p className={styles.lead}>
          <b>인위적인 착색</b>을 <b>덜어내고</b>, <br />
          <b>정원의 생생한 과즙빛</b>을 <b>편안하게 물들입니다.</b>
        </p>
      </div>
      <ul className={styles.list}>
        {POINTS.map(({ number, image, alt, title, lines }) => (
          <li key={number} className={styles.card}>
            <div className={styles.photo}>
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(width < 1024px) 100vw, 31vw"
              />
            </div>
            <p className={styles.number}>{number}</p>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.text}>
              {lines[0]} <br />
              {lines[1]}
            </p>
            <button
              type="button"
              className={styles.more}
              aria-label={`${number} VIEW MORE`}
              onClick={showComingSoon}
            >
              VIEW MORE &gt;
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
