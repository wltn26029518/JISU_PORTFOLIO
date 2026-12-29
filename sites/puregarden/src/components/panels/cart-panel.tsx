"use client";

import Image from "next/image";
import { useEffect } from "react";
import { asset } from "@/lib/base-path";
import { formatNumber, getProduct } from "@/lib/products";
import {
  cartCount,
  cartTotal,
  MAX_QUANTITY,
  useCart,
  type CartItem,
} from "@/stores/cart";
import { showComingSoon, useUi } from "@/stores/ui";
import styles from "./cart-panel.module.css";
import { SidePanel } from "./side-panel";

export function CartPanel() {
  const items = useCart((state) => state.items);
  const slide = useUi((state) => state.cartEntry === "slide");

  useEffect(() => {
    void useCart.persist.rehydrate();
  }, []);

  return (
    <SidePanel name="cart" label="장바구니" side="right" slide={slide}>
      <div className={styles.cart}>
        <h2 className={styles.title} aria-live="polite">
          ADD TO CART ({cartCount(items)})
        </h2>
        <ul className={styles.items}>
          {items.map((item) => (
            <CartRow key={item.id} {...item} />
          ))}
        </ul>
        <p className={styles.total}>
          Total <span>₩{formatNumber(cartTotal(items))}</span>
        </p>
        <button
          type="button"
          className={styles.checkout}
          onClick={showComingSoon}
        >
          CHECKOUT
        </button>
      </div>
    </SidePanel>
  );
}

function CartRow({ id, quantity }: CartItem) {
  const setQuantity = useCart((state) => state.setQuantity);
  const remove = useCart((state) => state.remove);
  const { name, price, image } = getProduct(id);

  return (
    <li className={styles.row}>
      <Image
        src={image}
        alt=""
        width={88}
        height={88}
        className={styles.photo}
      />
      <div className={styles.info}>
        <p className={styles.name}>퓨어 글로우 틴트 / {name}</p>
        <p className={styles.price}>{formatNumber(price)}원</p>
        <div className={styles.controls}>
          <div
            className={styles.stepper}
            role="group"
            aria-label={`${name} 수량`}
          >
            <button
              type="button"
              aria-label="하나 빼기"
              disabled={quantity <= 1}
              onClick={() => setQuantity(id, quantity - 1)}
            >
              <Image
                src={asset("/icons/minus.svg")}
                alt=""
                width={13}
                height={13}
              />
            </button>
            <output className={styles.quantity}>{quantity}</output>
            <button
              type="button"
              aria-label="하나 더하기"
              disabled={quantity >= MAX_QUANTITY}
              onClick={() => setQuantity(id, quantity + 1)}
            >
              <Image
                src={asset("/icons/plus.svg")}
                alt=""
                width={9}
                height={9}
              />
            </button>
          </div>
          <button
            type="button"
            className={styles.remove}
            aria-label={`${name} 삭제`}
            onClick={() => remove(id)}
          >
            <Image
              src={asset("/icons/trash.svg")}
              alt=""
              width={7}
              height={6}
            />
          </button>
        </div>
      </div>
    </li>
  );
}
