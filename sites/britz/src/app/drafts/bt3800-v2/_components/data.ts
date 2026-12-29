import { asset } from "@/lib/base-path";

import type { CSSProperties } from "react";

export const ASSETS = asset("/drafts/bt3800-v2");

export const COLORS = ["black", "white"] as const;
export type Color = (typeof COLORS)[number];

/** In the order a drag walks through them. */
export const SCREENS = [
  "intro",
  "noise",
  "points",
  "spec",
  "about",
  "features",
  "scene",
  "buy",
] as const;
export type Screen = (typeof SCREENS)[number];

export const SCREEN_LABELS: Record<Screen, string> = {
  intro: "인트로",
  noise: "노이즈 캔슬링",
  points: "주요 기능",
  spec: "스펙",
  about: "제품 소개",
  features: "기능 자세히 보기",
  scene: "사용 장면",
  buy: "구매",
};

export const FEATURES = [
  {
    id: "bluetooth",
    name: "Bluetooth 5.3",
    caption: ["블루투스 V5.3 칩셋 탑재", "로 ", "빠른 페어링", " 가능"],
    alt: "Britz 블루투스 칩셋",
    bar: 191,
  },
  {
    id: "anc",
    name: "Hybrid ANC",
    caption: ["-42dB 강력한 하이브리드", "로 ", "노이즈 캔슬링"],
    alt: "소음을 줄여주는 헤드폰",
    bar: 319,
  },
  {
    id: "driver",
    name: "40mm Driver",
    caption: ["40mm 드라이버", "로 ", "고품질 사운드 ", "지원"],
    alt: "40mm 드라이버의 내부 구조",
    bar: 447,
  },
  {
    id: "battery",
    name: "68 Hours Battery",
    caption: ["최대 68시간(ANC Off) ", "", "연속 재생"],
    alt: "헤드폰의 배터리",
    bar: 603,
  },
  {
    id: "folding",
    name: "Folding Design",
    caption: ["휴대성", "을 ", "높여주는 플립 앤 폴더 디자인"],
    alt: "접히는 헤드폰",
    bar: 833,
  },
] as const;
export type FeatureId = (typeof FEATURES)[number]["id"];

export const PHOTOS = [1, 2, 3, 4] as const;
export type Photo = (typeof PHOTOS)[number];

export type HomeState = {
  screen: Screen;
  color: Color;
  feature: FeatureId;
  photo: Photo;
};

type Params = { get(name: string): string | null };

const pick = <T extends string>(
  options: readonly T[],
  value: string | null,
  fallback: T,
) => options.find((option) => option === value) ?? fallback;

/** Without a known screen the page starts at the intro, like the prototype. */
export function parseState(params: Params): HomeState {
  return {
    screen: pick(SCREENS, params.get("screen"), "intro"),
    color: pick(COLORS, params.get("color"), "black"),
    feature: pick(
      FEATURES.map((f) => f.id),
      params.get("feature"),
      "bluetooth",
    ),
    photo: PHOTOS.find((n) => String(n) === params.get("photo")) ?? 1,
  };
}

export function toQuery({ screen, color, feature, photo }: HomeState) {
  // The intro always leads to the black headphone, so it has nothing to keep.
  if (screen === "intro") return "?";
  const params = new URLSearchParams({ screen, color });
  if (screen === "features") params.set("feature", feature);
  if (screen === "buy") params.set("photo", String(photo));
  return `?${params}`;
}

export type Motion = { kind: "fade" | "move"; ms: number; easing: string };

const INTRO_EASING = "cubic-bezier(0.41, 0.01, 0.19, 0.99)";
export const INTRO_WAIT_MS = 800;
export const MENU_MOTION: Motion = {
  kind: "fade",
  ms: 500,
  easing: "ease-out",
};
export const COLOR_MOTION: Motion = {
  kind: "fade",
  ms: 300,
  easing: "ease-out",
};

/** Durations and curves of the prototype, per pair of neighboring screens. */
export function stepMotion(from: Screen, to: Screen, color: Color): Motion {
  if (from === "intro") return { kind: "fade", ms: 1000, easing: INTRO_EASING };
  if (to === "intro") return { kind: "fade", ms: 1000, easing: "ease-out" };
  if (color === "white") return { kind: "move", ms: 300, easing: "ease-out" };
  const first = [from, to].every((s) => s === "noise" || s === "points");
  return { kind: "fade", ms: 500, easing: first ? "linear" : "ease-out" };
}

/** Dragging up or left goes on, down or right goes back. */
export const dragDirection = (dx: number, dy: number): 1 | -1 =>
  (Math.abs(dy) >= Math.abs(dx) ? dy : dx) < 0 ? 1 : -1;

/** A box in the 1920x1080 frame, in Figma px. Used by `.at` in the styles. */
export const at = (x: number, y: number, w?: number, h?: number) =>
  ({ "--x": x, "--y": y, "--w": w, "--h": h }) as CSSProperties;

type Box = readonly [x: number, y: number, w: number, h: number];

/** The headphone of each screen, without the empty space around it. */
export const PICTURES: Record<
  "hero" | "point" | "spec" | "about",
  Record<Color, Box>
> = {
  hero: {
    black: [770.7, 262.4, 583.3, 712.4],
    white: [761.6, 265.4, 586.6, 711.3],
  },
  point: {
    black: [556.1, -3, 823.5, 1013.6],
    white: [541.1, -18, 844.6, 1041.1],
  },
  spec: {
    black: [546.7, -27.5, 877.6, 925.3],
    white: [543.6, -33.3, 894.2, 929.6],
  },
  about: {
    black: [974.1, -49.4, 798, 860.7],
    white: [971.8, 18, 775.5, 813.8],
  },
};

export const SHOP: Record<
  Color,
  { frame: number; photos: Record<Photo, Box>; thumbs: Record<Photo, number> }
> = {
  black: {
    frame: 155,
    photos: {
      1: [270, 217.2, 452, 552],
      2: [244.6, 220.4, 511.9, 539.6],
      3: [265.2, 266.3, 484.4, 466.2],
      4: [275.9, 221.6, 454.7, 559.8],
    },
    thumbs: { 1: 156, 2: 342, 3: 527, 4: 714 },
  },
  white: {
    frame: 150,
    photos: {
      1: [260.9, 217.2, 453.5, 547.1],
      2: [243.6, 215.4, 516.3, 534.9],
      3: [256.1, 267.7, 494.9, 471.6],
      4: [255.7, 227, 473, 549.6],
    },
    thumbs: { 1: 152, 2: 336, 3: 518, 4: 702 },
  },
};

/** How many of each color are in the cart. 0 means it is not in there. */
export type Cart = Record<Color, number>;
export const EMPTY_CART: Cart = { black: 0, white: 0 };
export const MAX_QUANTITY = 10;
const PRICE = 48_000;

export const clampQuantity = (n: number) =>
  Math.min(MAX_QUANTITY, Math.max(1, n));
export const addToCart = (
  cart: Cart,
  color: Color,
  quantity: number,
): Cart => ({
  ...cart,
  [color]: clampQuantity(cart[color] + quantity),
});
/** Reads a saved cart. Anything unexpected counts as not in the cart. */
export function parseCart(json: string | null): Cart {
  let saved: Partial<Record<Color, unknown>> | null = null;
  try {
    saved = JSON.parse(json ?? "null");
  } catch {
    return EMPTY_CART;
  }
  const quantity = (value: unknown) =>
    Number.isInteger(value) && (value as number) > 0
      ? clampQuantity(value as number)
      : 0;
  return { black: quantity(saved?.black), white: quantity(saved?.white) };
}
export const cartCount = (cart: Cart) => cart.black + cart.white;
export const won = (items: number) =>
  `₩${(items * PRICE).toLocaleString("ko-KR")}`;
