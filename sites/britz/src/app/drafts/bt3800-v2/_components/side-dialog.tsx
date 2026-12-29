/* eslint-disable @next/next/no-img-element -- icons */
import { useEffect, useId, useRef } from "react";
import {
  ASSETS,
  cartCount,
  COLORS,
  EMPTY_CART,
  won,
  type Cart,
  type Screen,
} from "./data";
import styles from "./dialog.module.css";
import { Picture } from "./picture";
import { Popup } from "./popup";
import { Stepper } from "./stepper";

export type SideView = "menu" | "cart" | "done";

type SideDialogProps = {
  view: SideView | null;
  cart: Cart;
  onCart: (cart: Cart) => void;
  onView: (view: SideView) => void;
  onScreen: (screen: Screen) => void;
  onClose: () => void;
};

const MENU: { name: string; screen: Screen }[] = [
  { name: "HOME", screen: "noise" },
  { name: "ABOUT", screen: "about" },
  { name: "SPEC", screen: "spec" },
  { name: "BUY NOW", screen: "buy" },
];

/** The menu, the cart and the thank-you note swap places in one panel. */
export function SideDialog({
  view,
  cart,
  onCart,
  onView,
  onScreen,
  onClose,
}: SideDialogProps) {
  const titleId = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const items = COLORS.filter((color) => cart[color] > 0);
  const count = cartCount(cart);

  // The button that was pressed may be gone, so the focus moves to the title.
  const shown = view && `${view}-${items.length}`;
  const lastShown = useRef(shown);
  useEffect(() => {
    if (shown && lastShown.current) title.current?.focus();
    lastShown.current = shown;
  }, [shown]);

  return (
    <Popup
      open={view !== null}
      onClose={onClose}
      className={styles.side}
      aria-labelledby={titleId}
    >
      <div className={styles.panel}>
        <div className={styles.top}>
          <h2 id={titleId} ref={title} tabIndex={-1}>
            {view === "menu" && "MENU"}
            {view === "done" && "CHECK OUT"}
            {view === "cart" && (
              <>
                ADD TO CART <span className={styles.count}>({count})</span>
              </>
            )}
          </h2>
          <button
            type="button"
            className={styles.close}
            aria-label="닫기"
            onClick={onClose}
          >
            <img src={`${ASSETS}/close.svg`} alt="" />
          </button>
        </div>

        {view === "menu" && (
          <ul className={styles.menu}>
            {MENU.map(({ name, screen }) => (
              <li key={name}>
                <button type="button" onClick={() => onScreen(screen)}>
                  {name}
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => onView("cart")}>
                CART
              </button>
            </li>
          </ul>
        )}

        {view === "cart" && items.length > 0 && (
          <ul className={styles.items}>
            {items.map((color) => (
              <li key={color} data-item={color}>
                <Picture name={`hero-${color}`} alt="" />
                <div>
                  <p className={styles.name}>
                    BT3800 ANC /{color}
                    <br />
                    {won(1)}
                  </p>
                  <div className={styles.controls}>
                    <Stepper
                      value={cart[color]}
                      onChange={(n) => onCart({ ...cart, [color]: n })}
                      label={`${color} 수량`}
                    />
                    <button
                      type="button"
                      className={styles.remove}
                      aria-label={`BT3800 ANC ${color} 삭제`}
                      onClick={() => onCart({ ...cart, [color]: 0 })}
                    >
                      <img src={`${ASSETS}/trash.svg`} alt="" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        {view === "cart" && items.length === 0 && (
          <p className={styles.message}>YOUR CART IS EMPTY</p>
        )}
        {view === "done" && (
          <p className={styles.message}>THANK YOU FOR YOUR ORDER</p>
        )}

        {(view === "cart" || view === "done") && (
          <div className={styles.footer}>
            {view === "cart" && (
              <p className={styles.total}>
                <span>TOTAL</span>
                <output>{won(count)}</output>
              </p>
            )}
            {view === "cart" && items.length > 0 ? (
              <button
                type="button"
                className={styles.action}
                onClick={() => {
                  onCart(EMPTY_CART);
                  onView("done");
                }}
              >
                CHECK OUT
              </button>
            ) : (
              <button type="button" className={styles.action} onClick={onClose}>
                CONTINUE SHOPPING
              </button>
            )}
          </div>
        )}
      </div>
    </Popup>
  );
}
