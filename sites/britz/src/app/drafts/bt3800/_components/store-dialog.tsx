import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import { asset } from "@/lib/base-path";
import styles from "./bt3800.module.css";

type StoreDialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  total?: string;
};

export type Popup = "reviews" | "cart";

type StoreDialogsProps = { popup: Popup | null; onClose: () => void };

/** Both header popups, the same on every screen. */
export function StoreDialogs({ popup, onClose }: StoreDialogsProps) {
  return (
    <>
      <StoreDialog
        open={popup === "reviews"}
        onClose={onClose}
        title="REVIEWS"
        message="NO REVIEWS YET"
      />
      <StoreDialog
        open={popup === "cart"}
        onClose={onClose}
        title="ADD TO CART"
        message="YOUR CART IS EMPTY"
        total="₩0"
      />
    </>
  );
}

/** Reviews and cart share this panel; both are empty in the prototype. */
function StoreDialog({
  open,
  onClose,
  title,
  message,
  total,
}: StoreDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        // The panel fills the dialog, so this is a click outside of it.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <div className={styles.panelTop}>
          <h2 id={titleId}>
            {title} <span className={styles.count}>(0)</span>
          </h2>
          <button
            type="button"
            className={styles.close}
            aria-label="닫기"
            onClick={onClose}
          >
            <Image
              src={asset("/drafts/bt3800/close.svg")}
              alt=""
              width={15}
              height={15}
            />
          </button>
        </div>
        <p className={styles.panelMessage}>{message}</p>
        {total && (
          <p className={styles.total}>
            <span>TOTAL</span>
            <span className={styles.totalPrice}>{total}</span>
          </p>
        )}
        <button type="button" className={styles.continue} onClick={onClose}>
          CONTINUE SHOPPING
        </button>
      </div>
    </dialog>
  );
}
