"use client";

import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BuyScreen } from "./buy-screen";
import { ColorDialog } from "./color-dialog";
import {
  addToCart,
  INTRO_WAIT_MS,
  SCREEN_LABELS,
  SCREENS,
  type Color,
  type Screen,
} from "./data";
import { FeaturesScreen } from "./features-screen";
import { fontVariables } from "./fonts";
import styles from "./page.module.css";
import {
  AboutScreen,
  IntroScreen,
  NoiseScreen,
  PointsScreen,
  SceneScreen,
  SpecScreen,
} from "./screens";
import { SideDialog, type SideView } from "./side-dialog";
import { SiteHeader } from "./site-header";
import { useCart } from "./use-cart";
import { useHomeState } from "./use-home-state";
import { useStepGestures } from "./use-step-gestures";

type Popup = "color" | SideView;

export function HomePage() {
  const home = useHomeState();
  const { screen, color, motion, leaving, open, choose, step } = home;
  const [popup, setPopup] = useState<Popup | null>(null);
  const [cart, setCart] = useCart();
  const [quantity, setQuantity] = useState(1);
  const page = useRef<HTMLDivElement>(null);
  const isIntro = screen === "intro";

  useStepGestures(page, (direction, source) => {
    // Only a drag returns to the intro. A wheel or key that goes one step too
    // far should not play it again.
    if (screen === "noise" && direction === -1 && source !== "drag") return;
    step(direction);
  });

  const leaveIntro = useEffectEvent(() => step(1));
  useEffect(() => {
    if (!isIntro) return;
    const timer = setTimeout(leaveIntro, INTRO_WAIT_MS);
    return () => clearTimeout(timer);
  }, [isIntro]);

  const goTo = (next: Screen, nextColor: Color = color) => {
    setPopup(null);
    open({ screen: next, color: nextColor });
  };

  const contents: Record<Screen, ReactNode> = {
    intro: <IntroScreen />,
    noise: <NoiseScreen onAbout={() => goTo("about")} />,
    points: <PointsScreen />,
    spec: <SpecScreen />,
    about: <AboutScreen />,
    features: (
      <FeaturesScreen
        feature={home.feature}
        onSelect={(feature) => choose({ feature })}
      />
    ),
    scene: <SceneScreen />,
    buy: (
      <BuyScreen
        color={color}
        photo={home.photo}
        quantity={quantity}
        added={popup === "cart"}
        onColor={(next) => choose({ color: next })}
        onPhoto={(photo) => choose({ photo })}
        onQuantity={setQuantity}
        onAdd={() => {
          setCart(addToCart(cart, color, quantity));
          setPopup("cart");
        }}
      />
    ),
  };
  const position = SCREENS.indexOf(screen);

  return (
    <div
      ref={page}
      className={cn(styles.page, fontVariables)}
      data-color={color}
      data-motion={motion?.kind}
      style={
        {
          "--duration": `${motion?.ms ?? 0}ms`,
          "--easing": motion?.easing ?? "linear",
        } as CSSProperties
      }
    >
      <a href="#main" className={styles.skip}>
        본문으로 건너뛰기
      </a>
      <SiteHeader
        screen={screen}
        hidden={isIntro}
        onScreen={goTo}
        onProduct={() => setPopup("color")}
        onMenu={() => setPopup("menu")}
        onCart={() => setPopup("cart")}
      />

      <main id="main" tabIndex={-1} className={styles.stage}>
        <h1 className={styles.srOnly}>Britz BT3800 ANC</h1>
        {SCREENS.map((id, index) => {
          // Neighbors are ready before a drag; the rest loads when needed.
          const ready = Math.abs(index - position) <= 1 || id === leaving;
          return (
            <section
              key={id}
              data-screen={id}
              aria-label={SCREEN_LABELS[id]}
              className={cn(styles.slide, id === screen && styles.shown)}
              inert={id !== screen}
            >
              {ready && contents[id]}
            </section>
          );
        })}
      </main>

      {/* Drags and swipes need a way that works without a pointer. */}
      {!isIntro && (
        <div className={styles.steps}>
          {position > 1 && (
            <button type="button" onClick={() => step(-1)}>
              이전 화면
            </button>
          )}
          {position < SCREENS.length - 1 && (
            <button type="button" onClick={() => step(1)}>
              다음 화면
            </button>
          )}
        </div>
      )}
      <p className={styles.srOnly} role="status">
        {!isIntro && `${SCREEN_LABELS[screen]} 화면`}
      </p>

      <ColorDialog
        open={popup === "color"}
        onClose={() => setPopup(null)}
        onSelect={(next) => goTo("noise", next)}
      />
      <SideDialog
        view={popup === "color" ? null : popup}
        cart={cart}
        onCart={setCart}
        onView={setPopup}
        onScreen={goTo}
        onClose={() => setPopup(null)}
      />
    </div>
  );
}
