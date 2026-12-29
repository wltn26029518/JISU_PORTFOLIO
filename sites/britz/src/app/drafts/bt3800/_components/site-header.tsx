import Link from "next/link";
import { asset } from "@/lib/base-path";
import styles from "./bt3800.module.css";
import { stateQuery, type Color } from "./data";
import {
  HOME_PATH,
  STORY_MENU,
  STORY_PATH,
  storyQuery,
  type SectionId,
  type Slide,
} from "./story-data";
import { ThemedImage } from "./themed";

type SiteHeaderProps = {
  color: Color;
  /** Set on the first screen, where the logo only resets the angle. */
  onLogo?: () => void;
  /** Set on the Story screen, where the menus stay on the same page. */
  onStoryMenu?: (slide: Slide, section?: SectionId) => void;
  onReviews: () => void;
  onCart: () => void;
};

export function SiteHeader({
  color,
  onLogo,
  onStoryMenu,
  onReviews,
  onCart,
}: SiteHeaderProps) {
  return (
    <header className={styles.header}>
      <Link
        href={`${HOME_PATH}${stateQuery({ color, angle: 1 })}`}
        className={styles.logo}
        aria-label="Britz, 첫 화면으로"
        onNavigate={(event) => {
          if (!onLogo) return;
          // Same page: change the state in place instead of refetching.
          event.preventDefault();
          onLogo();
        }}
      >
        <ThemedImage
          name={asset("/drafts/bt3800/logo")}
          ext="png"
          color={color}
          width={90}
          height={41}
        />
      </Link>

      <nav className={styles.nav} aria-label="주 메뉴">
        {STORY_MENU.map(({ name, slide, section }) => (
          <Link
            key={name}
            href={`${STORY_PATH}${storyQuery(slide, section)}`}
            onNavigate={(event) => {
              if (!onStoryMenu) return;
              event.preventDefault();
              onStoryMenu(slide, section);
            }}
          >
            {name}
          </Link>
        ))}
        <button type="button" aria-haspopup="dialog" onClick={onReviews}>
          Reviews
        </button>
      </nav>

      {/* The prototype has no text or link here, so it is only a shape. */}
      <span className={styles.headerBar} aria-hidden />

      <button
        type="button"
        className={styles.cart}
        aria-label="장바구니"
        aria-haspopup="dialog"
        onClick={onCart}
      >
        <span className={styles.cartIcon}>
          <ThemedImage
            name={asset("/drafts/bt3800/cart-disc")}
            color={color}
            width={37}
            height={37}
            className={styles.cartDisc}
          />
          <ThemedImage
            name={asset("/drafts/bt3800/cart-basket")}
            color={color}
            width={14}
            height={8}
            className={styles.cartBasket}
          />
          <ThemedImage
            name={asset("/drafts/bt3800/cart-outline")}
            color={color}
            width={18}
            height={12}
            className={styles.cartOutline}
          />
          <ThemedImage
            name={asset("/drafts/bt3800/cart-wheel")}
            color={color}
            width={4}
            height={4}
            className={styles.cartWheelLeft}
          />
          <ThemedImage
            name={asset("/drafts/bt3800/cart-wheel")}
            color={color}
            width={4}
            height={4}
            className={styles.cartWheelRight}
          />
        </span>
      </button>
    </header>
  );
}
