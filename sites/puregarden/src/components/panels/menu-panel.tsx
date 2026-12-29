"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { asset } from "@/lib/base-path";
import { PRODUCTS } from "@/lib/products";
import { showComingSoon, useUi } from "@/stores/ui";
import styles from "./menu-panel.module.css";
import { SidePanel } from "./side-panel";

type MenuItem = { label: string; href?: string; color: string };

const MENU: { id: string; title: string; items: MenuItem[] }[] = [
  {
    id: "brand",
    title: "Brand",
    items: [{ label: "Brand Story", href: "#story", color: "#2b2b2b" }],
  },
  {
    id: "pure-glow",
    title: "Pure Glow",
    items: PRODUCTS.map(({ id, label, color }) => ({
      label,
      href: `#${id}`,
      color,
    })),
  },
  {
    id: "community",
    title: "Community",
    items: [{ label: "Event", color: "#2b2b2b" }],
  },
];

export function MenuPanel() {
  const closePanel = useUi((state) => state.closePanel);
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <SidePanel name="menu" label="메뉴" side="left">
      <nav className={styles.menu} aria-label="전체 메뉴">
        {MENU.map(({ id, title, items }) => {
          const open = openId === id;
          return (
            <div key={id}>
              <button
                type="button"
                className={styles.heading}
                aria-expanded={open}
                aria-controls={`menu-${id}`}
                onClick={() => setOpenId(open ? null : id)}
              >
                {title}
                <Image
                  src={asset("/icons/arrow.svg")}
                  alt=""
                  width={24}
                  height={24}
                  className={styles.arrow}
                />
              </button>
              <div
                id={`menu-${id}`}
                className={styles.group}
                data-open={open}
                inert={!open}
              >
                <ul>
                  {items.map(({ label, href, color }) => {
                    const style = { "--hover": color } as CSSProperties;
                    return (
                      <li key={label}>
                        {href ? (
                          <a
                            href={href}
                            className={styles.item}
                            style={style}
                            onClick={closePanel}
                          >
                            {label}
                          </a>
                        ) : (
                          <button
                            type="button"
                            className={styles.item}
                            style={style}
                            onClick={showComingSoon}
                          >
                            {label}
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </nav>
    </SidePanel>
  );
}
