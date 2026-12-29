import { asset } from "@/lib/base-path";

export const HOME_PATH = "/drafts/bt3800";
export const STORY_PATH = `${HOME_PATH}/story`;

export const SLIDES = [1, 2, 3, 4] as const;
export type Slide = (typeof SLIDES)[number];
/** The long Sound/Specs content only exists below this slide. */
export const LAST_SLIDE: Slide = 4;

/** Picture box in Figma px, measured in the 1440x1024 frame. */
type SlideInfo = {
  label: string;
  src: string;
  /** Shown instead of a moving picture when reduced motion is on. */
  still?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  /** Top of the white mark on the 826px progress bar. */
  mark: number;
};

const IMAGES = asset("/drafts/bt3800");

export const SLIDE_INFO: Record<Slide, SlideInfo> = {
  1: {
    label: "부품이 모두 흩어진 모습",
    src: `${IMAGES}/story-1.webp`,
    x: -226,
    y: 110.6,
    width: 1888.2,
    height: 1054,
    mark: 0,
  },
  2: {
    label: "부품이 모이기 시작한 모습",
    src: `${IMAGES}/story-2.webp`,
    x: -238.8,
    y: 102.8,
    width: 1913.7,
    height: 1070,
    mark: 142,
  },
  3: {
    label: "대부분 조립된 모습",
    src: `${IMAGES}/story-3.webp`,
    x: -229.9,
    y: 103,
    width: 1895.8,
    height: 1058,
    mark: 312,
  },
  4: {
    label: "완성된 모습",
    src: `${IMAGES}/story-4.webp`,
    still: `${IMAGES}/story-4-still.webp`,
    x: -225.3,
    y: 75.3,
    width: 1886.6,
    height: 1054.2,
    mark: 552,
  },
};

export type SectionId = "bluetooth" | "anc" | "driver" | "battery" | "folding";

type Section = {
  id: SectionId;
  name: string;
  /** Bold and regular parts alternate, starting with bold. */
  caption: string[];
  /** Position in the 1440px frame. */
  x: number;
  y: number;
  /** Lime part of the 601px bar. */
  bar: number;
};

/** In the order they appear on the page, which is also the menu order. */
export const SECTIONS: Section[] = [
  {
    id: "bluetooth",
    name: "Bluetooth 5.3",
    caption: ["블루투스 V5.3 칩셋 탑재", "로 ", "빠른 페어링", " 가능"],
    x: 28,
    y: 1623,
    bar: 72,
  },
  {
    id: "anc",
    name: "Hybrid ANC",
    caption: ["-42dB 강력한 하이브리드", "로 ", "노이즈 캔슬링"],
    x: 11,
    y: 2580,
    bar: 215,
  },
  {
    id: "driver",
    name: "40mm Driver",
    caption: ["40mm 드라이버", "로 ", "고품질 사운드 ", "지원"],
    x: 28,
    y: 3349,
    bar: 319,
  },
  {
    id: "battery",
    name: "68 Hours Battery",
    caption: ["최대 68시간(ANC Off)", " 연속 재생"],
    x: 28,
    y: 4212,
    bar: 406,
  },
  {
    id: "folding",
    name: "Folding Design",
    caption: ["휴대성", "을 ", "높여주는 플립 앤 폴더 디자인"],
    x: 28,
    y: 5076,
    bar: 601,
  },
];

/** Counting numbers: they stop once on `values[pause]`, then on the last one. */
export const STATS = [
  {
    values: ["0", "-12", "-24", "-36", "-42"],
    pause: 1,
    unit: "HYBRID",
    label: "Active noise cancellation",
  },
  {
    values: ["00", "12", "24", "36", "48", "60", "68"],
    pause: 2,
    unit: "HOURS",
    label: "Ultra-long battery",
  },
  {
    values: ["00", "10", "20", "30", "32", "36", "40"],
    pause: 2,
    unit: "mm",
    unitRest: "DRIVER",
    label: "High-resolution audio",
  },
];

// Transition times from the prototype, all ease-out.
export const DRAG_MS = 300;
export const MENU_MS = 600;

/** Unknown or missing values fall back to the first slide. */
export function parseSlide(params: {
  get(name: string): string | null;
}): Slide {
  const slide = params.get("slide");
  return SLIDES.find((s) => String(s) === slide) ?? SLIDES[0];
}

export function storyQuery(slide: Slide, section?: SectionId) {
  return `?slide=${slide}${section ? `#${section}` : ""}`;
}

/** Where the header menus lead. */
export const STORY_MENU: {
  name: string;
  slide: Slide;
  section?: SectionId;
}[] = [
  { name: "Story", slide: 1 },
  { name: "Sound", slide: LAST_SLIDE, section: "driver" },
  { name: "Specs", slide: LAST_SLIDE, section: "bluetooth" },
];

const DRAG_ZONE = 267 / 1024;

/**
 * The prototype's drag areas: anything starting in the top strip goes back,
 * anything starting in the bottom strip goes on. Between them, where the
 * prototype has nothing, the drag direction decides.
 * @param at where the drag started, 0 (top) to 1 (bottom)
 */
export function dragDirection(at: number, dy: number): 1 | -1 {
  if (at <= DRAG_ZONE) return -1;
  if (at >= 1 - DRAG_ZONE) return 1;
  return dy < 0 ? 1 : -1;
}
