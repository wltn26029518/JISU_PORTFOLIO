import { asset } from "@/lib/base-path";

export const COLORS = ["black", "white"] as const;
export const ANGLES = [1, 2, 3] as const;

export type Color = (typeof COLORS)[number];
export type Angle = (typeof ANGLES)[number];
export type ProductState = { color: Color; angle: Angle };
export type Motion = { duration: number; easing: string };

export const COLOR_LABELS: Record<Color, string> = {
  black: "블랙",
  white: "화이트",
};

export const ANGLE_LABELS: Record<Angle, string> = {
  1: "비스듬한 모습",
  2: "정면",
  3: "접은 모습",
};

export const SPECS = [
  { value: "68 HOURS", label: "최대 재생 시간 (노이즈 캔슬링 꺼짐 기준)" },
  { value: "40mm", label: "티타늄 진동판 드라이버" },
];

/** Headphone box in Figma px: absolute position and size in the 1440 frame. */
type Shot = { src: string; x: number; y: number; size: number };

export const SHOTS: Record<Color, Record<Angle, Shot>> = {
  black: {
    1: {
      src: asset("/drafts/bt3800/headphone-black-1.png"),
      x: 151,
      y: 190,
      size: 612,
    },
    2: {
      src: asset("/drafts/bt3800/headphone-black-2.png"),
      x: 180,
      y: 190,
      size: 612,
    },
    3: {
      src: asset("/drafts/bt3800/headphone-black-3.png"),
      x: 180,
      y: 190,
      size: 612,
    },
  },
  white: {
    1: {
      src: asset("/drafts/bt3800/headphone-white-1.png"),
      x: 185,
      y: 190,
      size: 572,
    },
    2: {
      src: asset("/drafts/bt3800/headphone-white-2.png"),
      x: 175,
      y: 159,
      size: 612,
    },
    3: {
      src: asset("/drafts/bt3800/headphone-white-3.png"),
      x: 228,
      y: 254,
      size: 516,
    },
  },
};

// Transition values from the prototype.
export const DIALOG_MS = 300;
const EASE_OUT = "ease-out";
export const ANGLE_MOTION: Motion = {
  duration: 600,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
};
export const RESET_MOTION: Motion = { duration: 600, easing: EASE_OUT };

/** The prototype uses 0.3s only when leaving the very first frame. */
export function colorMotion(from: ProductState): Motion {
  const isFirstFrame = from.color === "black" && from.angle === 1;
  return { duration: isFirstFrame ? 300 : 600, easing: EASE_OUT };
}

/** Unknown or missing values fall back to the first screen. */
export function parseState(params: {
  get(name: string): string | null;
}): ProductState {
  const color = params.get("color");
  const angle = params.get("angle");
  return {
    color: COLORS.find((c) => c === color) ?? COLORS[0],
    angle: ANGLES.find((a) => String(a) === angle) ?? ANGLES[0],
  };
}

export function stateQuery({ color, angle }: ProductState) {
  return `?color=${color}&angle=${angle}`;
}
