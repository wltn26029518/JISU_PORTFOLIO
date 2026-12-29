"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Notice } from "@/components/ui/notice";
import { useUi, type PanelName } from "@/stores/ui";
import styles from "./side-panel.module.css";

export function SidePanel({
  name,
  label,
  side,
  slide = false,
  children,
}: {
  name: PanelName;
  label: string;
  side: "left" | "right";
  /** Slide in from the edge instead of fading in. */
  slide?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = useUi((state) => state.panel === name);
  const closePanel = useUi((state) => state.closePanel);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={styles.panel}
      data-side={side}
      data-slide={slide}
      onCancel={(event) => {
        event.preventDefault();
        closePanel();
      }}
      // The browser can also close it by itself.
      onClose={() => {
        if (useUi.getState().panel === name) closePanel();
      }}
      // The content fills the dialog, so only the backdrop hits it directly.
      onClick={(event) => {
        if (event.target === event.currentTarget) closePanel();
      }}
    >
      <div className={styles.content}>
        {children}
        <button type="button" className={styles.close} onClick={closePanel}>
          닫기
        </button>
      </div>
      <Notice scope={name} />
    </dialog>
  );
}
