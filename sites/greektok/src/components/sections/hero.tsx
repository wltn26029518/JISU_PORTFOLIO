import Image from "next/image";
import { SectionNav } from "@/components/ui/section-nav";
import { asset } from "@/lib/base-path";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <header className={styles.header}>
        <p className={styles.logo} translate="no">
          GREEK TOK
        </p>
        <SectionNav label="주요 메뉴" />
      </header>
      <div className={styles.content}>
        <p className={styles.lead}>고단백 · 무지방 그릭요거트</p>
        <h1 className={styles.title} translate="no">
          GREEK TOK
          <br />
          YOGURT
        </h1>
        <a href="#flavors" className={styles.button}>
          세 가지 맛 보기
        </a>
      </div>
      <div className={styles.photo}>
        <Image
          src={asset("/images/hero.webp")}
          alt="받침대 위에 놓인 그릭톡 딸기, 플레인, 블루베리 요거트"
          fill
          preload
          sizes="(width < 1024px) 200vw, 100vw"
        />
      </div>
    </section>
  );
}
