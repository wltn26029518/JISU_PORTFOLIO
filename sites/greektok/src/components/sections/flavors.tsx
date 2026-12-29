import Image from "next/image";
import type { CSSProperties } from "react";
import { asset } from "@/lib/base-path";
import styles from "./flavors.module.css";

const FLAVORS = [
  {
    name: "딸기",
    image: "/images/strawberry.webp",
    alt: "톡톡 씹히는 딸기가 올라간 그릭톡 딸기 요거트",
    calories: 110,
    sugar: 5,
    note: "설탕 0%, 생과일 유래",
    color: "#e4253d",
    ink: "#fff",
  },
  {
    name: "플레인",
    image: "/images/plain.webp",
    alt: "신선한 우유가 가득한 그릭톡 플레인 요거트",
    calories: 105,
    sugar: 1.5,
    note: "무가당, 0% SUGAR ADDED",
    color: "#ededed",
    ink: "#28201e",
  },
  {
    name: "블루베리",
    image: "/images/blueberry.webp",
    alt: "톡톡 씹히는 블루베리가 올라간 그릭톡 블루베리 요거트",
    calories: 105,
    sugar: 5,
    note: "설탕 0%, 생과일 유래",
    color: "#9a53c3",
    ink: "#fff",
  },
] as const;

export function Flavors() {
  return (
    <section id="flavors" className={styles.section}>
      <h2 className="sr-only">세 가지 맛</h2>
      {FLAVORS.map((flavor) => (
        <article
          key={flavor.name}
          style={
            {
              "--color": flavor.color,
              "--ink-on-color": flavor.ink,
            } as CSSProperties
          }
          className={styles.flavor}
        >
          <h3 className="sr-only">{flavor.name}</h3>
          <div className={styles.photo}>
            <Image
              src={asset(flavor.image)}
              alt={flavor.alt}
              fill
              sizes="(width < 1024px) 100vw, 34vw"
            />
          </div>
          <div className={styles.facts}>
            <dl className={styles.list}>
              <Fact name="칼로리" value={flavor.calories} unit="kcal" />
              <Fact name="단백질" value={10} unit="g" />
              <Fact name="지방" value={0} unit="g" />
              <Fact name="당류" value={flavor.sugar} unit="g" />
            </dl>
            <p className={styles.note}>{flavor.note}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

function Fact(props: { name: string; value: number; unit: "g" | "kcal" }) {
  return (
    <div>
      <dt className={styles.name}>{props.name}</dt>
      <dd className={styles.value}>
        {props.value}
        <span className={styles[props.unit]}>{props.unit}</span>
      </dd>
    </div>
  );
}
