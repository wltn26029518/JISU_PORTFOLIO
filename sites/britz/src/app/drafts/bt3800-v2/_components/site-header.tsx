/* eslint-disable @next/next/no-img-element -- tiny icons, already optimized */
import { cn } from "@/lib/utils";
import { ASSETS, type Screen } from "./data";
import styles from "./header.module.css";

type SiteHeaderProps = {
  screen: Screen;
  hidden: boolean;
  onScreen: (screen: Screen) => void;
  onProduct: () => void;
  onMenu: () => void;
  onCart: () => void;
};

export function SiteHeader({
  screen,
  hidden,
  onScreen,
  onProduct,
  onMenu,
  onCart,
}: SiteHeaderProps) {
  const isBuy = screen === "buy";
  const active =
    screen === "about" || screen === "spec" ? screen : isBuy ? null : "product";
  const mark = (id: typeof active) => cn(id === active && styles.active);

  return (
    <header className={cn(styles.header, hidden && styles.hidden)}>
      <button
        type="button"
        className={styles.logo}
        aria-label="Britz 첫 화면으로"
        onClick={() => onScreen("noise")}
      >
        <img src={`${ASSETS}/logo.png`} alt="" width={59} height={27} />
      </button>
      <nav className={styles.nav} aria-label="주 메뉴">
        <button
          type="button"
          className={mark("product")}
          aria-haspopup="dialog"
          onClick={onProduct}
        >
          PRODUCT
        </button>
        <button
          type="button"
          className={mark("about")}
          aria-current={screen === "about" || undefined}
          onClick={() => onScreen("about")}
        >
          ABOUT
        </button>
        <button
          type="button"
          className={mark("spec")}
          aria-current={screen === "spec" || undefined}
          onClick={() => onScreen("spec")}
        >
          SPEC
        </button>
        <button
          type="button"
          className={cn(styles.buy, isBuy && styles.bag)}
          aria-label={isBuy ? "BUY NOW, 장바구니 열기" : undefined}
          aria-haspopup={isBuy ? "dialog" : undefined}
          onClick={isBuy ? onCart : () => onScreen("buy")}
        >
          BUY NOW
          {isBuy && (
            <img src={`${ASSETS}/bag.svg`} alt="" width={17} height={19} />
          )}
        </button>
      </nav>
      <button
        type="button"
        className={styles.menu}
        aria-label="전체 메뉴 열기"
        aria-haspopup="dialog"
        onClick={onMenu}
      >
        <img src={`${ASSETS}/hamburger.svg`} alt="" width={23} height={16} />
      </button>
    </header>
  );
}
