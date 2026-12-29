import { SectionTitle } from "@/components/ui/section-title";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "./product-card";
import styles from "./product-list.module.css";

export function ProductList() {
  return (
    <section id="products" className={styles.section}>
      <SectionTitle>Product List</SectionTitle>
      <ul className={styles.list}>
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </section>
  );
}
