import Image from "next/image";
import { asset } from "@/lib/base-path";
import styles from "./fruit.module.css";

export function Fruit() {
  return (
    <section id="fruit" className={styles.section}>
      <div className={styles.photo}>
        <Image
          src={asset("/images/fruit.webp")}
          alt="딸기 조각과 우유가 튀어 오르는 그릭톡 딸기 요거트"
          fill
          sizes="(width < 1024px) 130vw, 69vw"
        />
      </div>
      <div className={styles.content}>
        <p className={styles.question}>
          “인공향료로 과일향만 낸 거 아니야?”
          <br />
          “설탕시럽만 가득 탄 거 아니야?”
        </p>
        <h2>
          <span className={styles.answer}>아닙니다</span>
          <span className={styles.reason}>
            100% 국산 생과육
            <br />
            통째로 썰어 넣었습니다!
          </span>
        </h2>
      </div>
    </section>
  );
}
