import styles from "./section-nav.module.css";

const SECTIONS = [
  { id: "flavors", name: "맛" },
  { id: "protein", name: "단백질" },
  { id: "texture", name: "식감" },
  { id: "fruit", name: "생과육" },
  { id: "reviews", name: "리뷰" },
];

export function SectionNav({ label }: { label: string }) {
  return (
    <nav aria-label={label}>
      <ul className={styles.list}>
        {SECTIONS.map(({ id, name }) => (
          <li key={id}>
            <a href={`#${id}`} className={styles.link}>
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
