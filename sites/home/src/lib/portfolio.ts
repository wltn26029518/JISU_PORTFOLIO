export type PortfolioItem = {
  title: string;
  description: string;
  /** Missing while the site is not ready; the row is then not a link. */
  href?: `/${string}`;
  image?: { src: `/${string}`; width: number; height: number };
};

/** Shown on the home page in this order. */
export const PORTFOLIO: PortfolioItem[] = [
  {
    title: "BRITZ BT3800 ANC",
    description: "노이즈 캔슬링 헤드폰 제품 홈페이지",
    href: "/britz/drafts/bt3800-v2",
    image: { src: "/britz.webp", width: 543, height: 662 },
  },
  {
    title: "퓨어가든 퓨어글로우 틴트",
    description: "과일 틴트 브랜드 홈페이지",
    href: "/puregarden",
    image: { src: "/puregarden.webp", width: 800, height: 791 },
  },
  {
    title: "그릭톡",
    description: "고단백 무지방 그릭요거트 홈페이지",
    href: "/greektok",
    image: { src: "/greektok.webp", width: 800, height: 663 },
  },
  // Not decided yet: replace each one when its work is known.
  { title: "포트폴리오 4", description: "준비 중" },
  { title: "포트폴리오 5", description: "준비 중" },
  { title: "포트폴리오 6", description: "준비 중" },
  { title: "포트폴리오 7", description: "준비 중" },
  { title: "포트폴리오 8", description: "준비 중" },
  { title: "포트폴리오 9", description: "준비 중" },
  { title: "포트폴리오 10", description: "준비 중" },
];
