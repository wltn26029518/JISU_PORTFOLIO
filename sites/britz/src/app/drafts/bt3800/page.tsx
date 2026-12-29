import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductPage } from "./_components/product-page";

export const metadata: Metadata = {
  title: "BT3800 ANC | Britz",
  description:
    "블루투스 노이즈 캔슬링 헤드폰 BT3800 ANC. 최대 68시간 재생, 40mm 티타늄 진동판 드라이버.",
};

export default function Page({ searchParams }: PageProps<"/drafts/bt3800">) {
  return (
    <Suspense fallback={null}>
      <RequestTimeProduct searchParams={searchParams} />
    </Suspense>
  );
}

// Awaiting searchParams renders this at request time, so the first HTML already
// shows the color and angle from the URL.
async function RequestTimeProduct({
  searchParams,
}: Pick<PageProps<"/drafts/bt3800">, "searchParams">) {
  await searchParams;
  return <ProductPage />;
}
