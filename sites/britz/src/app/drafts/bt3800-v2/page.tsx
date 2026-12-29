import type { Metadata } from "next";
import { Suspense } from "react";
import { HomePage } from "./_components/home-page";

export const metadata: Metadata = {
  title: "BT3800 ANC | Britz",
  description:
    "블루투스 노이즈 캔슬링 헤드폰 BT3800 ANC. 최대 68시간 재생, 40mm 드라이버, 하이브리드 ANC.",
};

export default function Page({ searchParams }: PageProps<"/drafts/bt3800-v2">) {
  return (
    <Suspense fallback={null}>
      <RequestTimeHome searchParams={searchParams} />
    </Suspense>
  );
}

// Awaiting searchParams renders this at request time, so the first HTML already
// shows the screen and color from the URL.
async function RequestTimeHome({
  searchParams,
}: Pick<PageProps<"/drafts/bt3800-v2">, "searchParams">) {
  await searchParams;
  return <HomePage />;
}
