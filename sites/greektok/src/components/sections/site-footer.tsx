import { SectionNav } from "@/components/ui/section-nav";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p className={styles.logo} translate="no">
        GREEK TOK
      </p>
      <div className={styles.row}>
        <p className={styles.text}>고단백 · 무지방 그릭요거트</p>
        <SectionNav label="하단 메뉴" />
      </div>
    </footer>
  );
}
