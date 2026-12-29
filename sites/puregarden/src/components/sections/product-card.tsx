"use client";

import Image from "next/image";
import { asset } from "@/lib/base-path";
import { discountPercent, formatNumber, type Product } from "@/lib/products";
import { useCart } from "@/stores/cart";
import { useUi } from "@/stores/ui";
import styles from "./product-list.module.css";

const PHOTO_SIZES = "(width < 640px) 100vw, (width < 1024px) 50vw, 22vw";

export function ProductCard({ product }: { product: Product }) {
  const add = useCart((state) => state.add);
  const openCart = useUi((state) => state.openCart);
  const { id, name, price, listPrice, image, modelImage } = product;

  return (
    <li id={id} className={styles.card}>
      <div className={styles.photos}>
        <Image
          src={image}
          alt={`${name} 틴트`}
          fill
          sizes={PHOTO_SIZES}
          className={styles.photo}
        />
        <Image
          src={modelImage}
          alt=""
          fill
          sizes={PHOTO_SIZES}
          className={styles.modelPhoto}
        />
        <button
          type="button"
          className={styles.bag}
          aria-label={`${name} 틴트 장바구니에 담기`}
          onClick={() => {
            add(id);
            openCart("slide");
          }}
        >
          <Image
            src={asset("/icons/bag.svg")}
            alt=""
            width={19}
            height={22}
            className={styles.bagIcon}
          />
        </button>
      </div>
      <h3 className={styles.name}>퓨어 글로우 틴트 [{name}]</h3>
      <div className={styles.prices}>
        <p>
          <span className="sr-only">정가 </span>
          <s className={styles.listPrice}>{formatNumber(listPrice)}원</s>
        </p>
        <p className={styles.price}>
          <span>{formatNumber(price)}원</span>
          <strong className={styles.discount}>
            {discountPercent(product)}%<span className="sr-only"> 할인</span>
          </strong>
        </p>
      </div>
    </li>
  );
}
