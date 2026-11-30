import Link from "next/link";
import { serviceAreas } from "../data/business";
import styles from "./Areas.module.css";

const slugMap: Record<string, string> = {
  "Redondo Beach": "/areas/redondo-beach",
};

export default function Areas() {
  return (
    <section id="areas" className="relative isolate overflow-hidden bg-[#080808] py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_70%_95%_at_86%_72%,rgba(124,8,5,0.26),transparent_62%),radial-gradient(ellipse_52%_65%_at_14%_10%,rgba(105,7,4,0.16),transparent_68%),linear-gradient(120deg,#080808_0%,#120605_52%,#080808_100%)]" />
      <div className={styles.radarMap} aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="mb-14 grid gap-9 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.4em] text-silver">
              <span className="h-px w-12 bg-red" />
              <span>Service areas</span>
            </div>
            <h2 className="font-display text-6xl leading-[0.78] tracking-tight md:whitespace-nowrap md:text-[7vw] lg:whitespace-normal lg:text-[6.2vw]">
              <span className="text-off">SERVING THE</span>
              <br className="md:hidden lg:block" />{" "}
              <span className="text-red">SOUTH BAY</span><span className="text-off">.</span>
            </h2>
          </div>
          <p className="max-w-xl border-l-2 border-red pl-5 text-base leading-relaxed text-off/90 sm:text-lg lg:col-span-5 lg:col-start-8 lg:mb-2">
            Integrity Auto Salon serves customers in Redondo Beach and surrounding South Bay
            communities. Contact us to confirm availability for your location and requested service.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {serviceAreas.map((area, index) => {
            const href = slugMap[area];
            const card = (
              <>
                <span className={styles.hoverSurface} />
                <span className={styles.pin} aria-hidden="true">
                  <LocationIcon />
                </span>
                <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.name}>{area}</span>
                
                <span className={styles.meta}></span>
                <span className={styles.arrow} aria-hidden="true">
                  <ArrowIcon />
                </span>
              </>
            );

            return (
              <li key={area}>
                {href ? (
                  <Link href={href as never} className={styles.card}>
                    {card}
                  </Link>
                ) : (
                  <Link href="/#contact" className={styles.card}>
                    {card}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col gap-6 border-l-2 border-red pl-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-xs uppercase tracking-[0.25em] text-off/90">
            Contact us to confirm availability for your location and requested service.
          </p>
          <Link href="/#contact" className={styles.cta}>
            Ask About Your Area
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M20 10c0 5.25-8 11-8 11S4 15.25 4 10a8 8 0 1 1 16 0Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
