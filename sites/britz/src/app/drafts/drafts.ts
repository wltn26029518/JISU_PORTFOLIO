/**
 * Every homepage draft shown on /drafts. To add one:
 * 1. src/app/drafts/<slug>/page.tsx, with its own code in <slug>/_components
 * 2. public/drafts/<slug>/ for its images
 * 3. an entry below
 *
 * Drafts must not import from each other, so one can change or go away alone.
 */
export type Draft = {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  createdAt: string;
  figmaUrl?: string;
};

export const DRAFTS: Draft[] = [
  {
    slug: "bt3800-v2",
    title: "BRITZ BT3800 ANC 홈페이지",
    description:
      "로고 인트로와 드래그로 넘기는 7개 화면(블랙·화이트), 전체 메뉴, 동작하는 장바구니",
    createdAt: "2026-12-27",
    figmaUrl:
      "https://www.figma.com/design/gl7cXrOHpbWYAdODislfsp/?node-id=921-1204",
  },
  {
    slug: "bt3800",
    title: "BRITZ BT3800 ANC",
    description:
      "제품 첫 화면(색상 2개, 각도 3개)과 Story 4단계, Sound·Specs 상세, 장바구니와 리뷰 팝업",
    createdAt: "2026-12-27",
    figmaUrl:
      "https://www.figma.com/design/gl7cXrOHpbWYAdODislfsp/?node-id=2-17",
  },
];
