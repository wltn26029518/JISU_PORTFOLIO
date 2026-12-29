import { cn } from "@/lib/utils";
import styles from "./section-title.module.css";

export function SectionTitle({
  children,
  green = false,
}: {
  children: string;
  green?: boolean;
}) {
  return (
    <h2 className={cn(styles.title, green && styles.green)}>{children}</h2>
  );
}
