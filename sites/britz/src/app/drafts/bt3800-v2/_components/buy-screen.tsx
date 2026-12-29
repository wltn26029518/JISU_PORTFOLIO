import { cn } from "@/lib/utils";
import styles from "./buy.module.css";
import { at, COLORS, PHOTOS, SHOP, type Color, type Photo } from "./data";
import { Picture } from "./picture";
import { Stepper } from "./stepper";
import shared from "./screens.module.css";

type BuyScreenProps = {
  color: Color;
  photo: Photo;
  quantity: number;
  added: boolean;
  onColor: (color: Color) => void;
  onPhoto: (photo: Photo) => void;
  onQuantity: (quantity: number) => void;
  onAdd: () => void;
};

const FACTS = [
  ["BATTERY", "UP TO 68H (ANC OFF)", 304, 304],
  ["DATE", "2024-02-06", 361, 364],
  ["INPUT", "5V 1A", 424, 424],
] as const;

const COLOR_NAMES: Record<Color, string> = { black: "블랙", white: "화이트" };

export function BuyScreen({
  color,
  photo,
  quantity,
  added,
  onColor,
  onPhoto,
  onQuantity,
  onAdd,
}: BuyScreenProps) {
  const shop = SHOP[color];
  return (
    <div className={cn(shared.frame, styles.buy)}>
      <div className={styles.gallery}>
        <span
          className={cn(shared.at, styles.box)}
          style={at(shop.frame - 1, 169, 707, 643)}
        />
        {COLORS.map((c) => (
          <Picture
            key={`${c}-${photo}`}
            name={`shop-${c}-${photo}`}
            alt={`BT3800 ANC ${COLOR_NAMES[c]}, 사진 ${photo}`}
            data-only={c}
            className={cn(shared.at, shared.headphone, styles.photo)}
            style={at(...SHOP[c].photos[photo])}
          />
        ))}
        <div className={styles.thumbs}>
          {PHOTOS.map((n) => (
            <button
              key={n}
              type="button"
              aria-label={`사진 ${n} 크게 보기`}
              aria-pressed={n === photo}
              className={cn(shared.at, styles.thumb)}
              style={at(shop.thumbs[n] - 1, 847.5, 147, 139)}
              onClick={() => onPhoto(n)}
            >
              <Picture name={`thumb-${color}-${n}`} alt="" />
            </button>
          ))}
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.head}>
          <h2 className={shared.at} style={at(958, 170)}>
            BT3800 ANC
          </h2>
          <p className={cn(shared.at, styles.colorName)} style={at(1650, 221)}>
            {color}
          </p>
        </div>
        <dl>
          {FACTS.map(([name, value, y, valueY]) => (
            <div key={name} className={styles.row}>
              <dt className={shared.at} style={at(957, y + 2)}>
                {name}
              </dt>
              <dd
                className={cn(shared.at, styles.value)}
                style={at(0, valueY + 2)}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>
        {[269, 491, 587].map((y) => (
          <span
            key={y}
            className={cn(shared.at, styles.rule)}
            style={at(959, y - 1, 785)}
          />
        ))}
        <div className={cn(styles.row, styles.colorRow)}>
          <h3 className={shared.at} style={at(959, 515)}>
            COLOR
          </h3>
          <div className={cn(shared.at, styles.swatches)} style={at(1605, 512)}>
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                data-swatch={c}
                aria-label={COLOR_NAMES[c]}
                aria-pressed={c === color}
                onClick={() => onColor(c)}
              />
            ))}
          </div>
        </div>
        <div className={cn(styles.row, styles.quantityRow)}>
          <h3 className={shared.at} style={at(959, 619)}>
            QUANTITY
          </h3>
          <div
            className={cn(shared.at, styles.quantity)}
            style={at(1535, 632, 226, 56)}
          >
            <Stepper value={quantity} onChange={onQuantity} label="구매 수량" />
          </div>
        </div>
        <button
          type="button"
          className={cn(shared.at, styles.add)}
          style={at(963, 718, 782, 71)}
          data-added={added || undefined}
          aria-haspopup="dialog"
          onClick={onAdd}
        >
          ADD TO CART
        </button>
      </div>
    </div>
  );
}
