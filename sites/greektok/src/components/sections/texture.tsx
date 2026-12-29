import Image from "next/image";
import { asset } from "@/lib/base-path";
import { TextureVideos } from "./texture-videos";
import styles from "./texture.module.css";

export function Texture() {
  return (
    <section id="texture" className={styles.section}>
      <div className={styles.intro}>
        <div className={styles.content}>
          <h2 className={styles.title}>
            크림치즈 바른 듯
            <br />
            꾸~덕한 그릭 요거트
          </h2>
          <p className={styles.text}>
            100% 유청제거로
            <br />
            진짜 꾸덕 쫀~득한 요거트
          </p>
        </div>
        <div className={styles.photo}>
          <Image
            src={asset("/images/spoon.webp")}
            alt="스쿱으로 꾸덕하게 떠낸 그릭 요거트"
            fill
            sizes="(width < 1024px) 100vw, 57vw"
          />
        </div>
      </div>
      <TextureVideos />
    </section>
  );
}
