import { useEffect, useRef, type ComponentProps } from "react";

type PopupProps = ComponentProps<"dialog"> & {
  open: boolean;
  onClose: () => void;
};

/** A modal that also closes on Escape and on a click outside of it. */
export function Popup({ open, onClose, children, ...props }: PopupProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={(event) => {
        // Fires late, so another click may have opened it again already.
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        // The content fills the dialog, so this is a click on the backdrop.
        if (event.target === event.currentTarget) onClose();
      }}
      {...props}
    >
      {children}
    </dialog>
  );
}
