/* eslint-disable @next/next/no-img-element -- icons */
import { ASSETS, clampQuantity, MAX_QUANTITY } from "./data";
import styles from "./stepper.module.css";

type StepperProps = {
  value: number;
  onChange: (value: number) => void;
  label: string;
};

export function Stepper({ value, onChange, label }: StepperProps) {
  return (
    <div className={styles.stepper} role="group" aria-label={label}>
      {/* aria-disabled keeps the focus when the limit is reached. */}
      <button
        type="button"
        aria-label="수량 줄이기"
        aria-disabled={value <= 1}
        onClick={() => onChange(clampQuantity(value - 1))}
      >
        <img src={`${ASSETS}/minus.svg`} alt="" />
      </button>
      <output>{value}</output>
      <button
        type="button"
        aria-label="수량 늘리기"
        aria-disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(clampQuantity(value + 1))}
      >
        <img src={`${ASSETS}/plus.svg`} alt="" />
      </button>
    </div>
  );
}
