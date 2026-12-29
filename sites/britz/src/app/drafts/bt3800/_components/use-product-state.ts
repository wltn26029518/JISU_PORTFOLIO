import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  ANGLE_MOTION,
  colorMotion,
  parseState,
  RESET_MOTION,
  stateQuery,
  type Angle,
  type Color,
  type Motion,
  type ProductState,
} from "./data";

/** Color and angle live in the URL, so a link or refresh keeps the screen. */
export function useProductState() {
  const state = parseState(useSearchParams());
  const [motion, setMotion] = useState<Motion>(ANGLE_MOTION);

  const update = (
    patch: Partial<ProductState>,
    getMotion: (from: ProductState) => Motion,
  ) => {
    // The address bar is already up to date even if React has not rendered yet.
    const from = parseState(new URLSearchParams(window.location.search));
    setMotion(getMotion(from));
    window.history.replaceState(null, "", stateQuery({ ...from, ...patch }));
  };

  return {
    ...state,
    motion,
    setColor: (color: Color) => update({ color }, colorMotion),
    setAngle: (angle: Angle) => update({ angle }, () => ANGLE_MOTION),
    resetAngle: () => update({ angle: 1 }, () => RESET_MOTION),
  };
}
