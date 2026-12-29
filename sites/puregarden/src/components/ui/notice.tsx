"use client";

import { useEffect } from "react";
import { useUi, type PanelName } from "@/stores/ui";
import styles from "./notice.module.css";

/**
 * Short message at the bottom. A panel makes the page behind it inert, so
 * each panel has its own copy and only the front one speaks.
 */
export function Notice({ scope }: { scope: "page" | PanelName }) {
  const active = useUi((state) => (state.panel ?? "page") === scope);
  const notice = useUi((state) => state.notice);
  const clearNotice = useUi((state) => state.clearNotice);
  const shown = active ? notice : null;

  useEffect(() => {
    if (!shown) return;
    const timer = setTimeout(clearNotice, 2500);
    return () => clearTimeout(timer);
  }, [shown, clearNotice]);

  return (
    <div role="status" className={styles.notice} data-scope={scope}>
      {shown && (
        <p key={shown.id} className={styles.text}>
          {shown.text}
        </p>
      )}
    </div>
  );
}
