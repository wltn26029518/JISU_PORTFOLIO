import styles from "./autoplay-toggle.module.css";

/** Not in the original, so it only shows up with keyboard focus. */
export function AutoplayToggle({
  label = "자동 넘김",
  stopped,
  onToggle,
}: {
  label?: string;
  stopped: boolean;
  onToggle: () => void;
}) {
  return (
    <button type="button" className={styles.toggle} onClick={onToggle}>
      {label} {stopped ? "다시 시작" : "멈추기"}
    </button>
  );
}
