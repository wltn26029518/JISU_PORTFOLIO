import Image from "next/image";
import { asset } from "@/lib/base-path";
import styles from "./protein.module.css";

const FOODS = [
  {
    name: "달걀 1~2개",
    note: ["달걀 1개(중란 50g)", "단백질 약 5.5g 기준"],
    image: { src: "/images/egg.webp", width: 570, height: 600 },
  },
  {
    name: "닭가슴살 1/2개",
    note: ["조리 닭가슴살 100g당", "단백질 약 23.0g 기준"],
    image: { src: "/images/chicken.webp", width: 570, height: 523 },
  },
  {
    name: "우유 1팩 반(350ml)",
    note: ["일반우유 100ml당", "단백질 약 3.0g 기준"],
    image: { src: "/images/milk.webp", width: 570, height: 547 },
  },
] as const;

export function Protein() {
  return (
    <section id="protein" className={styles.section}>
      <div className={styles.photo}>
        <Image
          src={asset("/images/cups.webp")}
          alt="뚜껑을 연 딸기, 플레인, 블루베리 요거트 세 컵"
          fill
          sizes="(width < 1024px) 100vw, 45vw"
        />
      </div>
      <div className={styles.content}>
        <h2 className={styles.title}>
          그릭톡 한 컵으로
          <br />
          단백질 10g 충전!
        </h2>
        <p className={styles.text}>
          한 끼 단백질은 확실하게 채우고
          <br />
          칼로리 부담은 가볍게~
        </p>
        <div className={styles.compare}>
          <p className={styles.equals}>
            <span aria-hidden>=</span>
            <span className="sr-only">단백질 10g은 아래와 같습니다</span>
          </p>
          <ul className={styles.foods}>
            {FOODS.map(({ name, note, image }) => (
              <li key={name} className={styles.food}>
                <div className={styles.picture}>
                  <Image
                    {...image}
                    src={asset(image.src)}
                    alt=""
                    sizes="(width < 1024px) 120px, 14vw"
                  />
                </div>
                <div>
                  <h3 className={styles.name}>{name}</h3>
                  <p className={styles.note}>
                    {note[0]}
                    <br />
                    {note[1]}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
