import Image from "next/image";
import { PORTFOLIO, type PortfolioItem } from "@/lib/portfolio";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-16 break-keep sm:px-8 sm:py-24">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        포트폴리오
      </h1>
      <ul className="mt-12 border-t border-neutral-900 sm:mt-20">
        {PORTFOLIO.map((item) => (
          <li key={item.title} className="border-b border-neutral-300">
            {item.href ? (
              // Another site on this domain, so a plain link and not next/link.
              <a
                href={item.href}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <Row item={item} />
              </a>
            ) : (
              <Row item={item} />
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}

function Row({ item }: { item: PortfolioItem }) {
  return (
    <div className="flex items-center gap-5 py-6 sm:gap-10 sm:py-8">
      <div className="flex aspect-4/3 w-28 shrink-0 items-center justify-center bg-neutral-100 p-3 sm:w-64 sm:p-6">
        {item.image && (
          <Image
            src={item.image.src}
            alt=""
            width={item.image.width}
            height={item.image.height}
            sizes="(min-width: 640px) 160px, 80px"
            loading="eager"
            className="h-full w-auto object-contain"
          />
        )}
      </div>
      <div className="min-w-0">
        <h2 className="text-xl font-semibold tracking-tight underline-offset-8 group-hover:underline sm:text-3xl">
          {item.title}
        </h2>
        <p className="mt-2 text-neutral-600 sm:text-lg">{item.description}</p>
      </div>
    </div>
  );
}
