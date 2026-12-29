import { Hero } from "@/components/hero/hero";
import { CartPanel } from "@/components/panels/cart-panel";
import { MenuPanel } from "@/components/panels/menu-panel";
import { BrandStory } from "@/components/sections/brand-story";
import { ProductList } from "@/components/sections/product-list";
import { Reviews } from "@/components/sections/reviews";
import { SiteFooter } from "@/components/sections/site-footer";
import { SpecialPoints } from "@/components/sections/special-points";
import { Notice } from "@/components/ui/notice";

export default function Home() {
  return (
    <>
      <a href="#products" className="skip-link">
        상품으로 바로가기
      </a>
      <div className="page">
        <main>
          <Hero />
          <ProductList />
          <BrandStory />
          <SpecialPoints />
          <Reviews />
        </main>
        <SiteFooter />
        <Notice scope="page" />
      </div>
      <MenuPanel />
      <CartPanel />
    </>
  );
}
