"use client";

import Image from "next/image";
import { useRef } from "react";
import styles from "./VehicleCare.module.css";

type CareItem = {
  k: string;
  t: string;
  d: string;
};

const icons = [
  { src: "/icons/ceramic-coating.png", width: 91, height: 91 },
  { src: "/icons/paint-correction.png", width: 134, height: 101 },
  { src: "/icons/interior-exterior-detailing.png", width: 84, height: 88 },
  { src: "/icons/service-options.png", width: 69, height: 82 },
];

export default function VehicleCare({
  id,
  location,
  description,
  items,
}: {
  id: string;
  location: string;
  description: string;
  items: readonly CareItem[];
}) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const moveSlider = (direction: number) => {
    const slider = sliderRef.current;
    const card = slider?.firstElementChild;
    if (!slider || !(card instanceof HTMLElement)) return;

    const gap = parseFloat(window.getComputedStyle(slider).columnGap) || 0;
    slider.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <section id={id} className={styles.section}>
      <div className="relative mx-auto max-w-[1600px] px-6 md:px-12">
        <div className={styles.headingRow}>
          <h2 className={styles.heading}>
            VEHICLE CARE FOR<br />{location.toUpperCase()}<span>.</span>
          </h2>
          <p className={styles.intro}>{description}</p>
        </div>

        <div id={`${id}-slider`} ref={sliderRef} className={styles.grid} role="region" aria-label="Vehicle care services" tabIndex={0}>
          {items.map((item, index) => (
            <article className={styles.card} key={item.k}>
              <div className={styles.cardTop}>
                <div className={styles.icon}>
                  <Image {...icons[index]} alt="" />
                </div>
                <span className={styles.number}><span>{item.k}</span></span>
              </div>
              <h3 className={styles.title}>{item.t}</h3>
              <span className={styles.underline} aria-hidden="true" />
              <p className={styles.description}>{item.d}</p>
            </article>
          ))}
        </div>
        <div className={styles.sliderControls}>
          <span>Swipe to explore</span>
          <div className={styles.sliderButtons}>
            <button type="button" aria-controls={`${id}-slider`} aria-label="Previous vehicle care service" onClick={() => moveSlider(-1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
            </button>
            <button type="button" aria-controls={`${id}-slider`} aria-label="Next vehicle care service" onClick={() => moveSlider(1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
