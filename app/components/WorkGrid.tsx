"use client";

import Image from "next/image";
import { useRef } from "react";

const shots = [
  {
    src: "/bmw-profile.webp",
    tag: "Green BMW coupe in profile",
    label: "9H GLOSS · 5YR",
    meta: "01",
  },
  {
    src: "/black-corvette.webp",
    tag: "Black Corvette after detailing",
    label: "2-STAGE POLISH",
    meta: "02",
  },
  {
    src: "/rivian-suv.webp",
    tag: "White Rivian SUV",
    label: "35% ALL AROUND",
    meta: "03",
  },
  {
    src: "/classic-porsche.webp",
    tag: "Classic black Porsche",
    label: "FULL RESET",
    meta: "04",
  },
  {
    src: "/silver-corvette.webp",
    tag: "Silver Corvette outdoors",
    label: "7YR SYSTEM",
    meta: "05",
  },
  {
    src: "/interior-detail.webp",
    tag: "Clean vehicle footwell and door sill",
    label: "WATER-OFF",
    meta: "06",
  },
  {
    src: "/white-porsche.webp",
    tag: "White Porsche sedan",
    label: "SWIRLS REMOVED",
    meta: "07",
  },
  {
    src: "/wheel-detail.webp",
    tag: "Detailed wheel on a dark vehicle",
    label: "DEEP EXTRACTION",
    meta: "08",
  },
  {
    src: "/black-suv.webp",
    tag: "Black Volkswagen SUV",
    label: "FULL DECON",
    meta: "09",
  },
  {
    src: "/porsche-suv.webp",
    tag: "Gray Porsche SUV outdoors",
    label: "DELIVERED",
    meta: "10",
  },
];

export default function WorkGrid() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const moveSlider = (direction: number) => {
    const slider = sliderRef.current;
    const firstCard = slider?.firstElementChild;
    if (!slider || !(firstCard instanceof HTMLElement)) return;

    const gap = parseFloat(window.getComputedStyle(slider).columnGap) || 0;
    slider.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <section id="work" className="relative bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
              <span className="h-px w-10 bg-red" />
              <span>Gallery</span>
            </div>
            <h2 className="font-display text-6xl leading-[0.9] tracking-tight text-off md:text-[7vw]">
              VEHICLE CARE GALLERY.
            </h2>
          </div>
          <div className="md:col-span-6 md:text-right">
            <p className="max-w-md text-base text-silver md:ml-auto">
              Explore examples related to ceramic coating, paint correction, interior
              detailing, window tint, and boat detailing.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 md:justify-end">
              <span className="site-tag border border-steel/60 bg-carbon px-3 py-1.5 uppercase text-off">
                Ceramic
              </span>
              <span className="site-tag border border-steel/60 bg-carbon px-3 py-1.5 uppercase text-off">
                Correction
              </span>
              <span className="site-tag border border-steel/60 bg-carbon px-3 py-1.5 uppercase text-off">
                Interior
              </span>
              <span className="site-tag border border-steel/60 bg-carbon px-3 py-1.5 uppercase text-off">
                Tint
              </span>
              <span className="site-tag border border-steel/60 bg-carbon px-3 py-1.5 uppercase text-off">
                Marine
              </span>
            </div>
          </div>
        </div>

        <div id="work-carousel" ref={sliderRef} role="region" aria-label="Vehicle care gallery" className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {shots.map((shot, i) => (
              <a
                key={shot.src}
                href="#contact"
                className="group relative isolate block w-full shrink-0 snap-start overflow-hidden md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
              >
                <div className="relative aspect-[4/3] md:aspect-[16/9]">
                  <Image
                    src={shot.src}
                    alt={shot.tag}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-all duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-red/0 mix-blend-overlay transition-colors duration-500 group-hover:bg-red/40" />

                  {/* Red light sweep on hover */}
                  <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-red/50 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]" />

                  {/* Corner marks */}
                  <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-off/70 transition-all duration-500 group-hover:border-red group-hover:h-5 group-hover:w-5" />
                  <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-off/70 transition-all duration-500 group-hover:border-red group-hover:h-5 group-hover:w-5" />
                  <span className="absolute left-3 bottom-3 h-3 w-3 border-l border-b border-off/70 transition-all duration-500 group-hover:border-red group-hover:h-5 group-hover:w-5" />
                  <span className="absolute right-3 bottom-3 h-3 w-3 border-r border-b border-off/70 transition-all duration-500 group-hover:border-red group-hover:h-5 group-hover:w-5" />

                  {/* Frame number top-left */}
                  {/* <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.3em] text-off">
                    PROJECT {shot.meta}
                  </span> */}

                  {/* Content bottom */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 md:p-5">
                    <div className="text-[11px] uppercase tracking-[0.3em] text-off">
                      <div className="text-silver transition-colors group-hover:text-off">
                        Vehicle care
                      </div>
                      <div className="mt-1 font-display text-base tracking-wider md:text-lg">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center border border-off/70 bg-ink/60 text-off opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 translate-x-3">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </a>
          ))}
        </div>

        <div className="mt-3 flex justify-end gap-2">
          <button type="button" onClick={() => moveSlider(-1)} aria-controls="work-carousel" aria-label="Previous work item" className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-off transition-colors hover:border-red hover:text-red">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m15 5-7 7 7 7" /></svg>
          </button>
          <button type="button" onClick={() => moveSlider(1)} aria-controls="work-carousel" aria-label="Next work item" className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-off transition-colors hover:border-red hover:text-red">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m9 5 7 7-7 7" /></svg>
          </button>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.3em] text-silver">
          {/* <span>+ New frames added weekly. Follow @integrityautocal.</span> */}
          {/* <a href="#contact" className="group inline-flex items-center gap-3 text-off">
            <span className="h-px w-10 bg-red transition-all duration-500 group-hover:w-20" />
            See the full portfolio
          </a> */}
        </div>
      </div>
    </section>
  );
}
