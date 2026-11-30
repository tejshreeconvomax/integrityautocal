"use client";

import { useRef, type ReactNode } from "react";
import styles from "./MobileSlider.module.css";

export default function MobileSlider({
  id,
  label,
  className,
  as = "div",
  children,
}: {
  id: string;
  label: string;
  className: string;
  as?: "div" | "ul";
  children: ReactNode;
}) {
  const sliderRef = useRef<HTMLElement>(null);
  const moveSlider = (direction: number) => {
    const slider = sliderRef.current;
    const item = slider?.firstElementChild;
    if (!slider || !(item instanceof HTMLElement)) return;
    const gap = parseFloat(window.getComputedStyle(slider).columnGap) || 0;
    slider.scrollBy({
      left: direction * (item.getBoundingClientRect().width + gap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  const trackClassName = `${className} ${styles.track}`;
  return (
    <>
      {as === "ul" ? (
        <ul id={id} ref={sliderRef as React.RefObject<HTMLUListElement>} className={trackClassName} aria-label={label} tabIndex={0}>{children}</ul>
      ) : (
        <div id={id} ref={sliderRef as React.RefObject<HTMLDivElement>} className={trackClassName} role="region" aria-label={label} tabIndex={0}>{children}</div>
      )}
      <div className={styles.controls}>
        <span>Swipe to explore</span>
        <div className={styles.buttons}>
          <button type="button" aria-controls={id} aria-label={`Previous ${label}`} onClick={() => moveSlider(-1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <button type="button" aria-controls={id} aria-label={`Next ${label}`} onClick={() => moveSlider(1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </>
  );
}
