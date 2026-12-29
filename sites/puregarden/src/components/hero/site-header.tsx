"use client";

import Image from "next/image";
import { asset } from "@/lib/base-path";
import { showComingSoon, useUi } from "@/stores/ui";
import styles from "./site-header.module.css";

export function SiteHeader() {
  const openMenu = useUi((state) => state.openMenu);
  const openCart = useUi((state) => state.openCart);

  return (
    <header className={styles.header}>
      <button
        type="button"
        className={styles.menu}
        aria-label="Menu 열기"
        aria-haspopup="dialog"
        onClick={openMenu}
      >
        <Image
          src={asset("/icons/menu.svg")}
          alt=""
          width={18}
          height={15}
          className={styles.menuIcon}
        />
        <span className={styles.menuText}>Menu</span>
      </button>
      <p className={styles.logo} translate="no">
        Pure Garden
      </p>
      <div className={styles.actions}>
        <button type="button" aria-label="검색" onClick={showComingSoon}>
          <Image
            src={asset("/icons/search.svg")}
            alt=""
            width={34}
            height={36}
            className={styles.icon}
          />
        </button>
        <button type="button" aria-label="로그인" onClick={showComingSoon}>
          <Image
            src={asset("/icons/user.svg")}
            alt=""
            width={23}
            height={26}
            className={styles.userIcon}
          />
        </button>
        <button
          type="button"
          aria-label="장바구니 열기"
          aria-haspopup="dialog"
          onClick={() => openCart("fade")}
        >
          <Image
            src={asset("/icons/bag-header.svg")}
            alt=""
            width={34}
            height={36}
            className={styles.icon}
          />
        </button>
      </div>
    </header>
  );
}
