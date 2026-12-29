/* eslint-disable @next/next/no-img-element -- the logo is a 2 KB file */
import type { CSSProperties } from "react";
import { ASSETS, at } from "./data";
import { Headphone, Picture } from "./picture";
import styles from "./screens.module.css";

export function IntroScreen() {
  const src = `${ASSETS}/logo-intro.png`;
  return (
    <div className={styles.intro}>
      <img src={src} alt="Britz" width={251} height={188} />
      <img src={src} alt="" width={251} height={188} className={styles.fill} />
    </div>
  );
}

export function NoiseScreen({ onAbout }: { onAbout: () => void }) {
  return (
    <div className={`${styles.frame} ${styles.noise}`}>
      <span
        className={`${styles.at} ${styles.disc}`}
        style={at(146, 559, 100, 100)}
      />
      <h2>
        <span
          className={`${styles.at} ${styles.noiseWord}`}
          style={at(252, 166)}
        >
          NOISE
        </span>{" "}
        <span
          className={`${styles.at} ${styles.cancelWord}`}
          style={at(442, 585)}
        >
          CANCEL
        </span>
      </h2>
      <Headphone
        view="hero"
        alt="BT3800 ANC 헤드폰"
        className={styles.floating}
      />
      <button
        type="button"
        className={`${styles.at} ${styles.pill}`}
        style={at(1364, 885, 304, 67)}
        onClick={onAbout}
      >
        BT3800 ANC
      </button>
    </div>
  );
}

export function PointsScreen() {
  return (
    <div className={`${styles.frame} ${styles.points}`}>
      <Headphone view="point" alt="옆에서 본 BT3800 ANC 헤드폰" />
      <Pointer line={[563, 681]} dot={[745, 664]} />
      <Pointer line={[1108, 384]} dot={[1055, 367]} />
      <div className={styles.point}>
        <h2 className={styles.at} style={at(121, 642)}>
          HYBRID ANC
        </h2>
        <p className={styles.at} style={at(201, 741, 256)}>
          최대 -42dB 소음 차단
          <br />
          주변소리 듣기 모드 지원
        </p>
      </div>
      <div className={styles.point}>
        <h2 className={styles.at} style={at(1283, 345)}>
          40mm DRIVER
        </h2>
        <p className={styles.at} style={at(1421, 439, 226)}>
          강력한 베이스 사운드
          <br />
          Hi-Res 오디오 인증
        </p>
      </div>
    </div>
  );
}

type PointerProps = { line: [number, number]; dot: [number, number] };

function Pointer({ line, dot }: PointerProps) {
  return (
    <span className={styles.pointer} aria-hidden>
      <span
        className={`${styles.at} ${styles.line}`}
        style={at(...line, 163, 2)}
      />
      <span
        className={`${styles.at} ${styles.dot}`}
        style={at(...dot, 34, 34)}
      />
    </span>
  );
}

const SPECS = [
  {
    title: "68H BATTERY",
    text: "한번 충전으로 압도적인 재생 시간",
    x: 145,
    y: 322,
    textAt: [185, 382],
  },
  {
    title: "WEIGHT 271g",
    text: "장시간 착용해도 부담 없는 초경량",
    x: 1434,
    y: 322,
    textAt: [1462, 382],
  },
  {
    title: "BLUETOOTH 5.3",
    text: "끊김 없이 더 빠르고 안정적인 연결",
    x: 122,
    y: 517,
    textAt: [183, 574],
  },
  {
    title: "FOLDING DESIGN",
    text: "편리한 플립 & 폴딩 구조",
    x: 1397,
    y: 517,
    textAt: [1506, 574],
  },
  {
    title: "FAST CHARGING",
    text: "2시간 충전 500mAh 배터리 완충",
    x: 121,
    y: 712,
    textAt: [187, 769],
  },
  {
    title: "MULTI PAIRING",
    text: "노트북과 스마트폰을 자유롭게",
    x: 1427,
    y: 712,
    textAt: [1478, 769],
  },
] as const;

export function SpecScreen() {
  return (
    <div className={`${styles.frame} ${styles.spec}`}>
      <Headphone view="spec" alt="앞에서 본 BT3800 ANC 헤드폰" />
      <h2 className={styles.srOnly}>스펙</h2>
      <ul>
        {SPECS.map(({ title, text, x, y, textAt }) => (
          <li key={title}>
            <h3 className={styles.at} style={at(x, y - 1)}>
              {title === "WEIGHT 271g" ? (
                <>
                  &nbsp;WEIGHT <span className={styles.weight}>271g</span>
                </>
              ) : (
                title
              )}
            </h3>
            <p className={styles.at} style={at(textAt[0], textAt[1] + 1)}>
              {text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const STATS = [
  {
    steps: ["0", "-12", "-24", "-36", "-42"],
    pause: 1,
    unit: "",
    name: "HYBRID",
    label: "ACTIVE NOISE CANCELLATION",
    x: [187, 339, 295.5],
    w: [135, 295],
  },
  {
    steps: ["00", "12", "24", "36", "48", "60", "68"],
    pause: 3,
    unit: "",
    name: "HOURS",
    label: "ULTRA-LONG BATTERY",
    x: [702, 847, 774.5],
    w: [121, 321],
  },
  {
    steps: ["00", "10", "20", "30", "32", "36", "40"],
    pause: 3,
    unit: "mm",
    name: "DRIVER",
    label: "HIGH-RESOLUTION AUDIO",
    x: [1190, 1327, 1383.5],
    w: [121, 256],
  },
] as const;

export function AboutScreen() {
  return (
    <div className={`${styles.frame} ${styles.about}`}>
      <Headphone
        view="about"
        alt="가까이에서 본 BT3800 ANC 헤드폰"
        className={styles.fromTop}
      />
      <h2 className={styles.at} style={at(207, 168)}>
        <span>BT3800</span>
        <br />
        ANC
      </h2>
      <div className={`${styles.at} ${styles.body}`} style={at(207, 524)}>
        <p>
          하이엔드 오디오 기술을 집약한 티타늄 드라이버와 인체공학적 설계로{" "}
          <br />
          완성된 최상의 착용감. 복잡한 소음은 지우고, 오직 사운드의 본질에만{" "}
          <br />
          집중하도록 설계되었습니다
        </p>
        <p>
          압도적인 40mm 드라이버가 선사하는 고해상도 사운드와 <br />
          강력한 노이즈 캔슬링의 조화. 단 한 번의 충전으로 76시간 동안 <br />
          멈추지 않는 완벽한 몰입을 경험하세요.
        </p>
      </div>
      <ul className={styles.stats}>
        {STATS.map(({ steps, pause, unit, name, label, x, w }) => (
          <li key={name}>
            <span
              className={`${styles.at} ${styles.digits}`}
              style={at(x[0], 882, w[0], 95)}
              aria-hidden
            >
              <span
                className={styles.reel}
                style={
                  {
                    "--pause": pause,
                    "--last": steps.length - 1,
                  } as CSSProperties
                }
              >
                {steps.map((step) => (
                  <span key={step}>{step}</span>
                ))}
              </span>
            </span>
            <span className={styles.srOnly}>{steps.at(-1)}</span>
            <span
              className={`${styles.at} ${styles.statName}`}
              style={at(x[1], 882)}
            >
              {unit && <span>{unit} </span>}
              {name}
            </span>
            <span
              className={`${styles.at} ${styles.statLabel}`}
              style={at(x[2], 1000, w[1])}
            >
              {label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SceneScreen() {
  return (
    <Picture
      moving
      name="subway"
      alt="지하철에서 BT3800 ANC 헤드폰을 들고 있는 사람"
      className={styles.scene}
    />
  );
}
