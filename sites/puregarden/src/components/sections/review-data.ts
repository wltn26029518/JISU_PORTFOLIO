import type { CSSProperties } from "react";
import { asset } from "@/lib/base-path";

export type Review = {
  id: string;
  image: string;
  /** Exceptions to a centered crop, as in the original. */
  photoStyle?: Pick<CSSProperties, "objectFit" | "objectPosition">;
  option: string;
  lines: [string, string, string];
  author: string;
  skin: string;
};

export const REVIEWS: Review[] = [
  {
    id: "strawberry",
    image: asset("/images/review-1.webp"),
    option: "[딸기]",
    lines: [
      "인공적인 핑크 착색이 아니라",
      "진짜 생딸기 베어 문 것처럼 투명하고 여리하게",
      "발색돼서 출근할 때 매일 바르고 있어요!",
    ],
    author: "min***님 후기",
    skin: "(웜톤 / 건성피부)",
  },
  {
    id: "peach",
    image: asset("/images/review-2.webp"),
    option: "[복숭아]",
    lines: [
      "틴트 바르고 시간 지나면 입술 껍질 벗겨지듯",
      "각질 일어나는 편인데, 식물성 보습막 덕분인지",
      "립밤 없이도 하루 종일 촉촉해서 감동했습니다",
    ],
    author: "suh****님 후기",
    skin: "(봄웜 라이트 / 지성피부)",
  },
  {
    id: "raspberry",
    image: asset("/images/review-3.webp"),
    photoStyle: { objectFit: "fill" },
    option: "[라즈베리]",
    lines: [
      "쿨톤 인생 틴트 찾았어요! 너무 쨍하거나 딥하지 않고",
      "덧발라도 탁해지지 않고 유리알 광택만 맑게 차올라서",
      "거울 볼 때마다 입술이 너무 예뻐 보여요~ㅎㅎ",
    ],
    author: "yer***님 후기",
    skin: "(여름 쿨톤 뮤트 / 복합성 피부)",
  },
  {
    id: "cherry",
    image: asset("/images/review-4.webp"),
    photoStyle: { objectPosition: "50% 17.5%" },
    option: "[체리]",
    lines: [
      "얼룩덜룩 남는 인공 착색이 아니라서 지워질 때도",
      "입술이 지저분하지 않아요. 비건 인증 제품이라 그런지",
      "하루 종일 편안해서 다른 색도 쟁이러 왔습니다~~",
    ],
    author: "chae****님 후기",
    skin: "(겨울 쿨톤 / 건성피부)",
  },
  {
    id: "mix",
    image: asset("/images/review-5.webp"),
    option: "[라즈베리] 외",
    lines: [
      "복숭아를 베이스로 입술 전체에 얇게 깔고",
      "안쪽에 체리를 톡톡 얹어주면 물빛 그라데이션 완성이에요.",
      "사계절 내내 부담 없이 손이 갈 것 같아요",
    ],
    author: "chae****님 후기",
    skin: "(겨울 쿨톤 / 건성피부)",
  },
];
