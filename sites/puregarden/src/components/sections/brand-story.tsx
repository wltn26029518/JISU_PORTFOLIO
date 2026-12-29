import Image from "next/image";
import { asset } from "@/lib/base-path";
import styles from "./brand-story.module.css";
import { StoryVideo } from "./story-video";

export function BrandStory() {
  return (
    <section id="story" className={styles.story}>
      <Image
        src={asset("/images/brand-story.webp")}
        alt="라즈베리 사이에 놓인 퓨어 글로우 틴트"
        fill
        sizes="100vw"
        className={styles.photo}
      />
      <StoryVideo />
      <div className={styles.content}>
        <h2 className={styles.title} translate="no">
          PURE GARDEN
        </h2>
        <p className={styles.text}>
          <b>햇살 아래</b> 자연스럽게 <b>익어가는 과일</b>에서 <br />
          <b>영감을 받은 뷰티 브랜드</b>입니다.
        </p>
      </div>
    </section>
  );
}
