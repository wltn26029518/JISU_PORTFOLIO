import { Flavors } from "@/components/sections/flavors";
import { Fruit } from "@/components/sections/fruit";
import { Hero } from "@/components/sections/hero";
import { Promises } from "@/components/sections/promises";
import { Protein } from "@/components/sections/protein";
import { Reviews } from "@/components/sections/reviews";
import { SiteFooter } from "@/components/sections/site-footer";
import { Texture } from "@/components/sections/texture";

export default function Home() {
  return (
    <>
      <a href="#flavors" className="skip-link">
        세 가지 맛으로 바로가기
      </a>
      <div className="page">
        <main>
          <Hero />
          <Promises />
          <Flavors />
          <Protein />
          <Texture />
          <Fruit />
          <Reviews />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
