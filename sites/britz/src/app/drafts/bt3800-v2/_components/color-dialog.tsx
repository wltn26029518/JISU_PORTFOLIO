import { COLORS, type Color } from "./data";
import styles from "./dialog.module.css";
import { Picture } from "./picture";
import { Popup } from "./popup";

type ColorDialogProps = {
  open: boolean;
  onClose: () => void;
  onSelect: (color: Color) => void;
};

export function ColorDialog({ open, onClose, onSelect }: ColorDialogProps) {
  return (
    <Popup
      open={open}
      onClose={onClose}
      className={styles.colors}
      aria-label="제품 색상 고르기"
    >
      <div className={styles.colorList}>
        {COLORS.map((color) => (
          <button key={color} type="button" onClick={() => onSelect(color)}>
            <Picture name={`pick-${color}`} alt="" loading="lazy" />
            <span>{color}</span>
          </button>
        ))}
      </div>
    </Popup>
  );
}
