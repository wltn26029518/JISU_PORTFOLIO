import Image from "next/image";
import { asset } from "@/lib/base-path";
import styles from "./reviews.module.css";

const REVIEWS = [
  {
    image: "/images/review-1.webp",
    title: "다이어트 요거트 드디어 정착해요!!",
    text: "그릭톡은 무지방인데도 제철 생딸기가 큼직하게 씹혀서 디저트 먹는 죄책감 없이 행복하게 식단 유지하고 있어요",
    author: "di_j**",
  },
  {
    image: "/images/review-2.webp",
    title: "유당불내증인데 속이 너무 편해요",
    text: "유당불내증이 심해서 불안해하며 먹었는데, 그릭톡은 유청을 제대로 분리해서 그런지 출근 전에 먹어도 더부룩한 느낌이 없어요~",
    author: "min_clean**",
  },
  {
    image: "/images/review-3.webp",
    title: "무지방인데 이렇게 꾸덕하고 맛있나요?!",
    text: "유명하다는 그릭요거트 다 먹어봤는데, 퍽퍽하거나 묽어서 손이 잘 안갔는데 그릭톡은 촉촉하고 부드럽게 목메임 1도 없는 완벽한 꾸덕함이라 너무너무 맛있게 먹었어요~",
    author: "kkoo_**",
  },
] as const;

export function Reviews() {
  return (
    <section id="reviews" className={styles.section}>
      <div>
        <h2 className={styles.title}>
          먼저 드셔보신 분들의
          <br />
          그릭톡 요거트 리얼후기
        </h2>
        <p className={styles.score}>
          <span className="sr-only">평점 </span>
          4.85<span> / 5</span>
        </p>
      </div>
      <ul className={styles.list}>
        {REVIEWS.map(({ image, title, text, author }) => (
          <li key={author} className={styles.review}>
            <Image
              src={asset(image)}
              alt=""
              width={522}
              height={600}
              sizes="(width < 1024px) 112px, 13vw"
              className={styles.photo}
            />
            <div>
              <h3 className={styles.name}>{title}</h3>
              <p className={styles.text}>{text}</p>
              <p className={styles.author}>{author}님의 후기</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
