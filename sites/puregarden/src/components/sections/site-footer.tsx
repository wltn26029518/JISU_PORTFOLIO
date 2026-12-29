"use client";

import { PRODUCTS } from "@/lib/products";
import { showComingSoon } from "@/stores/ui";
import styles from "./site-footer.module.css";

const COLUMNS = [
  {
    title: "BRAND",
    className: styles.brand,
    links: [{ label: "Brand Story", href: "#story" }],
  },
  {
    title: "PURE GLOW",
    className: styles.pureGlow,
    links: PRODUCTS.map(({ id, label }) => ({ label, href: `#${id}` })),
  },
  {
    title: "COMMUNITY",
    className: styles.community,
    links: [
      { label: "Review", href: "#review" },
      { label: "Event", href: null },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.about}>
          <p className={styles.logo} translate="no">
            PURE GARDEN
          </p>
          <p className={styles.description}>
            정원의 맑은 결을 닮은 생기를 전하는 <br />
            비건 뷰티 브랜드
          </p>
        </div>
        {COLUMNS.map(({ title, className, links }) => (
          <nav key={title} aria-label={title} className={className}>
            <p className={styles.columnTitle}>{title}</p>
            <ul>
              {links.map(({ label, href }) => (
                <li key={label}>
                  {href ? (
                    <a href={href}>{label}</a>
                  ) : (
                    <button type="button" onClick={showComingSoon}>
                      {label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className={styles.legal}>
        <div className={styles.legalText}>
          <p>
            회사명 (주)퓨어가든 ㅣ 대표 홍길동 ㅣ 주소 서울특별시 성동구
            연무장길 123 3 층 ㅣ 고객전화 1588-0000
          </p>
          <p>
            사업자등록번호 123-45-67890 ㅣ통신판매업신고 제2026-서울성동-0123호
            ㅣ 개인정보보호책임자 김가든
          </p>
          <p className={styles.copyright}>
            (주)퓨어가든 COPYRIGHT ⓒ PURE GARDEN CO., LTD. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
