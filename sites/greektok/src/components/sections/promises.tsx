import styles from "./promises.module.css";

const PROMISES = [
  {
    amount: 0,
    name: "무지방",
    text: ["식단 관리 중에도 걱정 없는", "무지방 0% 그릭요거트"],
    blob: "#e81933",
    ink: "#fff",
  },
  {
    amount: 10,
    name: "고단백",
    text: ["하루 한 컵으로 든든하게~", "순수 원유 농축 단백질 10g"],
    blob: "#f5a6c0",
    ink: "#441b15",
  },
  {
    amount: 0,
    name: "무가당",
    text: ["인공 설탕 ZERO!", "설탕 0%, 생과일 유래"],
    blob: "#fff0f5",
    ink: "#d9142d",
  },
];

export function Promises() {
  return (
    <section className={styles.section} aria-label="그릭톡의 세 가지 약속">
      <ul className={styles.list}>
        {PROMISES.map(({ amount, name, text, blob, ink }) => (
          <li key={name} className={styles.item}>
            <div className={styles.badge} style={{ color: ink }}>
              <svg viewBox="0 0 180 184" fill={blob} aria-hidden>
                <path d="M141.334 28.3431C115.167 29.6943 107.989 6.69466 85.9431 1.30995C62.4656 -4.42714 51.8691 9.84653 49.3601 21.517C47.426 30.5133 43.3606 34.4183 32.646 36.9198C25.0092 38.3243 18.2422 42.303 20.0147 53.2162C21.7872 64.1293 18.1945 70.6455 12.8463 74.5494C7.49819 78.454 2.50855 83.9968 0.753636 91.218C-2.21877 103.441 3.82374 116.245 14.9603 121.921C27.4749 128.164 34.1959 134.999 33.3169 149.173C33.0973 152.716 34.572 171.564 52.4648 165.867C56.9839 164.428 75.6784 154.724 87.023 172.734C89.8478 177.219 96.8426 181.631 103.234 183.195C120.375 187.382 137.899 174.715 139.64 157.273C141.527 144.367 143.869 138.315 157.786 142.823C171.556 147.283 179.796 128.069 172.091 118.212C161.398 107.103 174.158 87.1241 178.21 70.4533C183.749 47.6663 164.175 25.8614 141.334 28.3431Z" />
              </svg>
              <p className={styles.amount}>
                {amount}
                <span>g</span>
              </p>
              <h2 className={styles.name}>{name}</h2>
            </div>
            <p className={styles.text}>
              {text[0]}
              <br />
              {text[1]}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
