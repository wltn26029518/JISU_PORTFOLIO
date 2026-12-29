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
  { title: "포트폴리오 2", description: "준비 중" },
  { title: "포트폴리오 3", description: "준비 중" },
];
