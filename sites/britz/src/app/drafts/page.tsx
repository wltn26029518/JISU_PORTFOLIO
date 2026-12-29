import type { Metadata } from "next";
import Link from "next/link";
import { DRAFTS } from "./drafts";

export const metadata: Metadata = { title: "홈페이지 시안 목록" };

export default function DraftsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 break-keep sm:py-20">
      <h1 className="text-3xl font-bold tracking-tight">홈페이지 시안 목록</h1>
      <p className="mt-2 opacity-70">시안을 누르면 실제 화면이 열립니다.</p>
      <ul className="mt-8 border-t border-current/20">
        {DRAFTS.map((draft) => (
          <li
            key={draft.slug}
            className="flex flex-wrap items-center justify-between gap-x-6 border-b border-current/20 py-3"
          >
            <Link
              href={`/drafts/${draft.slug}`}
              className="min-w-0 flex-1 basis-72 rounded-sm py-3 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <span className="block text-xl font-semibold">{draft.title}</span>
              <span className="mt-1 block opacity-70">{draft.description}</span>
            </Link>
            <span className="flex items-center gap-5 text-sm">
              <time dateTime={draft.createdAt} className="opacity-70">
                {draft.createdAt}
              </time>
              {draft.figmaUrl && (
                <a
                  href={draft.figmaUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${draft.title} Figma 원본 열기`}
                  className="inline-flex min-h-11 items-center rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  Figma
                </a>
              )}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
