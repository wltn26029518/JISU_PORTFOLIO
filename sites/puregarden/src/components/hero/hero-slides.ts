import { asset } from "@/lib/base-path";

type HeroSlide = {
  image: string;
  alt: string;
  caption: string;
  /** Soft light behind the title. */
  glow: string;
  /** Where "자세히 보기" goes. */
  target: string;
  /** The two model slides use slightly larger, looser text. */
  large?: boolean;
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: asset("/images/hero-1.webp"),
    alt: "퓨어 글로우 틴트 네 가지 앞에서 윙크하는 모델",
    caption: "맑고 싱그러운 리얼 생과즙 립",
    glow: "rgb(219 206 204 / 0.91)",
    target: "#products",
    large: true,
  },
  {
    image: asset("/images/hero-2.webp"),
    alt: "퓨어 글로우 틴트 두 개를 눈 옆에 든 모델",
    caption: "끈적임 없는 수분광 과즙틴트",
    glow: "rgb(219 206 204 / 0.91)",
    target: "#products",
    large: true,
  },
  {
    image: asset("/images/hero-3.webp"),
    alt: "딸기 사이에 놓인 딸기 틴트",
    caption: "생딸기를 베어 문 듯 맑고 상큼한 핑크 레드",
    glow: "#a06760",
    target: "#strawberry",
  },
  {
    image: asset("/images/hero-4.webp"),
    alt: "라즈베리가 담긴 유리그릇에 넣는 라즈베리 틴트",
    caption: "갓 딴 라즈베리의 오묘함을 머금은 세련된 플럼 베리",
    glow: "#e397a1",
    target: "#raspberry",
  },
  {
    image: asset("/images/hero-5.webp"),
    alt: "복숭아가 담긴 유리그릇에 놓인 복숭아 틴트",
    caption: "햇살을 머금은 갓 수확 복숭아처럼 따스한 피치 코랄",
    glow: "#c35453",
    target: "#peach",
  },
  {
    image: asset("/images/hero-6.webp"),
    alt: "체리 사이에 놓인 체리 틴트",
    caption: "짙게 익은 체리 알맹이의 생동감을 담은 화사한 딥 체리",
    glow: "#d17577",
    target: "#cherry",
  },
];
