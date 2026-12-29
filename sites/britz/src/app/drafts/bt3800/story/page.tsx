import type { Metadata } from "next";
import { Suspense } from "react";
import { StoryPage } from "../_components/story-page";

export const metadata: Metadata = {
  title: "Story | BT3800 ANC | Britz",
  description:
    "BT3800 ANC의 구조와 기능. 블루투스 5.3, 하이브리드 노이즈 캔슬링, 40mm 드라이버, 68시간 배터리, 폴딩 디자인.",
};

export default function Page({
  searchParams,
}: PageProps<"/drafts/bt3800/story">) {
  return (
    <Suspense fallback={null}>
      <RequestTimeStory searchParams={searchParams} />
    </Suspense>
  );
}

// Same reason as the first screen: the first HTML shows the slide in the URL.
async function RequestTimeStory({
  searchParams,
}: Pick<PageProps<"/drafts/bt3800/story">, "searchParams">) {
  await searchParams;
  return <StoryPage />;
}
