import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import SectionNav, { type SectionNavItem } from "../../components/SectionNav";
import PhoneIcon from "../../components/PhoneIcon";
import {
  business,
  services,
  serviceAreas,
  testimonials,
} from "../../data/business";

const area = {
  name: "Redondo Beach",
  shortName: "Redondo",
  state: "California",
  stateShort: "CA",
  blurb:
    "Integrity Auto Salon offers ceramic coating, paint correction, detailing, window tint, and boat detailing for customers in Redondo Beach. Tell us what your vehicle needs, and we’ll discuss the available service options.",
};

export const metadata: Metadata = {
  title: "Auto Detailing in Redondo Beach | Integrity Auto Salon",
  description: "Explore ceramic coating, paint correction, detailing, window tint, and boat detailing for customers in Redondo Beach, CA.",
};

const sectionItems: readonly SectionNavItem[] = [
  { id: "area-home", label: "Redondo Beach", icon: "home" },
  { id: "why-redondo", label: "Why Redondo", icon: "shield" },
  { id: "local-services", label: "Local services", icon: "spark" },
  { id: "local-reviews", label: "Customer reviews", icon: "star" },
  { id: "areas", label: "Service areas", icon: "pin" },
  { id: "visit", label: "Plan your appointment", icon: "grid" },
  { id: "book", label: "Request a quote", icon: "message" },
];

const localBeats = [
  {
    k: "01",
    t: "Ceramic coating",
    d: "Add gloss and a protective layer that can make cleaning easier.",
  },
  {
    k: "02",
    t: "Paint correction",
    d: "Address the appearance of suitable swirls, haze, and other imperfections.",
  },
  {
    k: "03",
    t: "Interior and exterior detailing",
    d: "Keep the surfaces you see and use regularly clean and cared for.",
  },
  {
    k: "04",
    t: "Service options",
    d: "Contact us to confirm which services are available at your location.",
  },
];

const localReviews = testimonials.slice(0, 3);
const serviceDescriptions = [
  "Enhance gloss and help make routine cleaning easier.",
  "Reduce the appearance of suitable paint imperfections.",
  "Clean and refresh seats, carpets, and interior surfaces.",
  "Care for paint, wheels, and other exterior surfaces.",
  "Explore options for privacy and heat and UV reduction.",
  "Clean and care for your boat’s exterior.",
];

export default function RedondoBeachAreaPage() {
  return (
    <main className="relative bg-ink text-off grain">
      <Nav />
      <SectionNav items={sectionItems} />

      {/* Hero */}
      <section id="area-home" className="relative isolate overflow-hidden pt-28 md:pt-32">
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2400&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/75 via-ink/80 to-ink" />
        <div className="pointer-events-none absolute -left-32 top-1/3 -z-10 h-[480px] w-[480px] rounded-full bg-red/20 blur-[160px]" />

        <div className="mx-auto max-w-[1600px] px-6 pb-24 pt-16 md:px-12 md:pb-32 md:pt-24">
          {/* Breadcrumb */}

          <div className="grid gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-12">
              <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
                <span className="h-px w-10 bg-red" />
                <span>Auto detailing · Redondo Beach, CA</span>
              </div>
              <h1 className="font-display whitespace-nowrap leading-[0.82] tracking-tight text-off" style={{ fontSize: "min(var(--font-size-h1), 9vw)" }}>
                REDONDO BEACH
                <span className="text-red">.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg text-off/85 md:text-xl">
                {area.blurb}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="#book"
                  className="btn-sweep group flex items-center gap-3 bg-red px-7 py-5 text-xs font-semibold uppercase tracking-[0.3em] text-white"
                >
                  Request a Quote
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </a>
                <a
                  href={business.phoneHref}
                  className="group flex items-center gap-3 border border-off/50 px-7 py-5 text-xs font-semibold uppercase tracking-[0.3em] text-off transition-colors hover:border-red hover:text-red"
                >
                  <PhoneIcon />
                  Call {business.phone}
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Beats */}
      <section id="why-redondo" className="relative bg-ink py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <div className="mb-14 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 className="font-display text-5xl leading-[0.9] tracking-tight text-off md:text-[5.5vw]">VEHICLE CARE FOR REDONDO BEACH<span className="text-red">.</span></h2>
            </div>
            <p className="md:col-span-6 md:col-start-7 max-w-md text-base text-silver md:text-lg">
              Coastal conditions, sunlight, and everyday driving can affect a vehicle’s appearance.
              Regular cleaning and appropriate protection can help you care for its surfaces over time.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-4">
            {localBeats.map((b) => (
              <article
                key={b.k}
                className="group relative isolate flex flex-col justify-between gap-10 border border-steel/50 bg-carbon p-7 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-red hover:bg-ink hover:[box-shadow:0_30px_80px_-20px_rgba(225,6,0,0.35)]"
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
                <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]" />

                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl leading-none text-off transition-colors duration-500 group-hover:text-red md:text-6xl">
                    {b.k}
                  </span>
                  <span className="h-2 w-2 bg-red opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div>
                  <h3 className="font-display text-2xl tracking-wide text-off md:text-3xl">
                    <span className="relative inline-block">
                      {b.t}
                      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
                    </span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-silver transition-colors duration-500 group-hover:text-off/90">
                    {b.d}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services available */}
      <section id="local-services" className="relative bg-carbon py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <div className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
                <span className="h-px w-10 bg-red" />
                <span>06 services · available in {area.shortName}</span>
              </div>
              <h2 className="font-display text-5xl leading-[0.9] tracking-tight text-off md:text-[5.5vw]">
                SERVICES AVAILABLE TO
                <br className="md:hidden lg:block" />{" "}
                REDONDO BEACH CUSTOMERS<span className="text-red">.</span>
              </h2>
            </div>
            <p className="md:col-span-6 max-w-md text-base text-silver md:ml-auto md:text-right md:text-lg">
              Contact us to discuss your vehicle and confirm service availability.
            </p>
          </div>

          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, index) => (
              <li key={s.id}>
                <Link
                  href={
                    s.name === "Ceramic Coatings"
                      ? ("/services/ceramic-coating" as never)
                      : ("/#services" as never)
                  }
                  className="group relative isolate flex h-full flex-col justify-between gap-10 overflow-hidden border border-steel/50 bg-ink p-6 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-red hover:[box-shadow:0_30px_80px_-20px_rgba(225,6,0,0.35)] md:p-7"
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]" />

                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs text-silver">/ {s.id}</span>
                    <span className="h-1.5 w-1.5 bg-red pulse-dot" />
                  </div>
                  <div>
                    <h3 className="font-display text-3xl tracking-wide text-off md:text-4xl">
                      {s.name === "Boat Detailing" ? s.name : s.short}
                    </h3>
                    <p className="mt-3 text-sm text-silver">{serviceDescriptions[index]}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-silver transition-colors duration-500 group-hover:text-red">
                    <span>Ask About a Service</span>
                    <span className="inline-flex h-9 w-9 items-center justify-center border border-steel transition-all duration-500 group-hover:border-red group-hover:bg-red group-hover:text-white group-hover:rotate-45">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="square" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews from the area */}
      <section id="local-reviews" className="relative bg-ink py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <div className="mb-14 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
                <span className="h-px w-10 bg-red" />
                <span>Customer reviews</span>
              </div>
              <h2 className="font-display text-5xl leading-[0.9] tracking-tight text-off md:text-[5.5vw]">
                CUSTOMER REVIEWS<span className="text-red">.</span>
              </h2>
            </div>
            <div className="flex items-end md:col-span-6 md:justify-end">
              <div className="flex items-center gap-6">
                <div>
                  <div className="mt-1 text-xs uppercase tracking-[0.3em] text-silver">
                    See what customers have said about their experience with Integrity Auto Salon.
                  </div>
                </div>
                <div className="h-16 w-px bg-steel" />
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24" className="h-6 w-6 fill-red">
                      <path d="M12 2l2.9 7h7.1l-5.8 4.2 2.2 7.3L12 16l-6.4 4.5 2.2-7.3L2 9h7.1z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {localReviews.map((t, i) => (
              <blockquote
                key={t.name}
                className="group relative isolate flex h-full flex-col justify-between overflow-hidden border border-steel/50 bg-carbon p-7 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-red hover:[box-shadow:0_30px_80px_-20px_rgba(225,6,0,0.35)]"
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-red transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]" />

                <div>
                  <div className="mb-4 font-display text-4xl leading-none text-red">
                    /{String(i + 1).padStart(2, "0")}
                  </div>
                  <p className="text-sm leading-relaxed text-off/90 md:text-base">
                    “{t.body}”
                  </p>
                </div>
                <footer className="relative mt-8 border-t border-steel/50 pt-4 text-xs uppercase tracking-[0.25em] text-silver transition-colors duration-500 group-hover:border-red/60">
                  <div className="font-display text-base tracking-wider text-off">
                    {t.name}
                  </div>
                  <div className="mt-1">{t.date}</div>
                </footer>
              </blockquote>
            ))}
          </div>
          <Link href={"/#reviews" as never} className="mt-8 inline-flex text-off hover:text-red">Read Customer Reviews →</Link>
        </div>
      </section>

      {/* Other areas */}
      <section id="areas" className="relative bg-carbon py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <div className="mb-10 grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
                <span className="h-px w-10 bg-red" />
                <span>Other areas we serve · South Bay</span>
              </div>
              <h2 className="font-display text-5xl leading-[0.9] tracking-tight text-off md:text-[5.5vw]">
                OTHER SOUTH BAY SERVICE AREAS<span className="text-red">.</span>
              </h2>
            </div>
            <p className="md:col-span-5 max-w-md text-base text-silver md:ml-auto md:text-right md:text-lg">
              In addition to Redondo Beach, the current service-area list includes Hermosa Beach,
              Manhattan Beach, Palos Verdes, Rancho Palos Verdes, Rolling Hills, and Torrance.
              Contact us to confirm availability.
            </p>
          </div>

          <ul className="divide-y divide-steel/40 border-y border-steel/40">
            {serviceAreas.map((a, i) => {
              const current = a === area.name;
              return (
                <li key={a} className="group">
                  <div className="flex items-center justify-between gap-6 py-6 md:py-7">
                    <div className="flex items-center gap-6">
                      <span className="w-10 font-mono text-xs text-silver">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-display text-3xl tracking-wide md:text-5xl ${
                          current ? "text-red" : "text-off"
                        }`}
                      >
                        {a}
                      </span>
                    </div>
                    <span className="flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-silver">
                      <span className="hidden md:inline">{area.stateShort}</span>
                      <span className="inline-flex h-10 w-10 items-center justify-center border border-steel text-off transition-all duration-500 group-hover:border-red group-hover:bg-red group-hover:text-white">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="square" />
                        </svg>
                      </span>
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
          <a href="#book" className="mt-8 inline-flex text-off hover:text-red">Check Availability →</a>
        </div>
      </section>

      {/* Appointment information */}
      <section id="visit" className="relative bg-ink py-24 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-6 md:grid-cols-12 md:gap-10 md:px-12">
          <div className="md:col-span-5">
            <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
              <span className="h-px w-10 bg-red" />
              <span>Appointment information</span>
            </div>
            <h2 className="font-display text-5xl leading-[0.9] tracking-tight text-off md:text-[5vw]">
              PLAN YOUR APPOINTMENT<span className="text-red">.</span>
            </h2>
            <p className="mt-6 max-w-md text-base text-silver md:text-lg">
              Contact Integrity Auto Salon to discuss your vehicle, the service you need,
              and the appointment options available to you.
            </p>

            <dl className="mt-10 space-y-5 border-l border-red pl-6">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.3em] text-silver">
                  Phone
                </dt>
                <dd className="font-display text-3xl text-off">
                  <a href={business.phoneHref}>{business.phone}</a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.3em] text-silver">
                  Hours
                </dt>
                <dd className="mt-1 text-sm text-off/90">{business.hours}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.3em] text-silver">
                  Service area
                </dt>
                <dd className="mt-1 text-sm text-off/90">
                  {area.name}, {area.state}
                </dd>
              </div>
            </dl>
          </div>

          {/* Appointment panel */}
          <div id="book" className="md:col-span-7">
            <div className="relative overflow-hidden border border-steel/60 bg-carbon">
              <div className="flex items-center justify-between border-b border-steel/60 bg-ink/50 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-red pulse-dot" />
                  Service area · {area.name}
                </span>
                <span>Contact us for availability</span>
              </div>
              <div className="relative aspect-[16/10]">
                <Image
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=80"
                  alt=""
                  fill
                  sizes="(min-width: 768px) 55vw, 100vw"
                  className="object-cover grayscale"
                />
                <div className="absolute inset-0 bg-ink/70" />
                {/* Reticle corners */}
                <span className="absolute left-4 top-4 h-4 w-4 border-l-2 border-t-2 border-red" />
                <span className="absolute right-4 top-4 h-4 w-4 border-r-2 border-t-2 border-red" />
                <span className="absolute left-4 bottom-4 h-4 w-4 border-l-2 border-b-2 border-red" />
                <span className="absolute right-4 bottom-4 h-4 w-4 border-r-2 border-b-2 border-red" />
              </div>

              <div className="grid grid-cols-2 divide-x divide-steel/40 border-t border-steel/60">
                <div className="p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
                    Services
                  </div>
                  <div className="mt-2 font-display text-xl text-off">
                    Ceramic coating · Paint correction · Detailing
                  </div>
                </div>
                <div className="p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
                    Appointments
                  </div>
                  <div className="mt-2 font-display text-xl text-off">
                    Contact us to confirm availability
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={"/#contact" as never}
                className="btn-sweep group flex items-center gap-3 bg-red px-7 py-5 text-xs font-semibold uppercase tracking-[0.3em] text-white"
              >
                Request a quote
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <a
                href={business.phoneHref}
                className="group flex items-center gap-3 border border-off/50 px-7 py-5 text-xs font-semibold uppercase tracking-[0.3em] text-off transition-colors hover:border-red hover:text-red"
              >
                <PhoneIcon />
                Call {business.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

