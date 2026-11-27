import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import CeramicProtocol from "../../components/CeramicProtocol";
import Contact from "../../components/Contact";
import SectionNav, { type SectionNavItem } from "../../components/SectionNav";
import PhoneIcon from "../../components/PhoneIcon";
import { business, services } from "../../data/business";
import styles from "./packages.module.css";
import relatedStyles from "./related-services.module.css";

export const metadata: Metadata = {
  title:
    "Ceramic Coating in the South Bay | Integrity Auto Salon",
  description:
    "Learn how ceramic coating can enhance gloss and make vehicle care easier. Request a ceramic coating quote from Integrity Auto Salon.",
};

const sectionItems: readonly SectionNavItem[] = [
  { id: "service-home", label: "Ceramic coating", icon: "home" },
  { id: "protection", label: "Protection", icon: "shield" },
  { id: "packages", label: "Coating options", icon: "spark" },
  { id: "protocol", label: "Protocol", icon: "steps" },
  { id: "gallery", label: "Gallery", icon: "grid" },
  { id: "faqs", label: "FAQs", icon: "message" },
  { id: "related-services", label: "Related services", icon: "spark" },
  { id: "contact", label: "Request a quote", icon: "message" },
];

const faqs = [
  {
    q: "How long does a ceramic coating last?",
    a: "Durability varies by product, preparation, driving conditions, and maintenance. Ask us about the expected service life and care requirements for the coating quoted for your vehicle.",
  },
  {
    q: "Does ceramic coating prevent scratches?",
    a: "A coating does not make paint scratch-proof. Careful washing and prompt removal of contaminants remain important.",
  },
  {
    q: "Does my vehicle need paint correction first?",
    a: "Not every vehicle needs the same level of correction. We’ll discuss the finish and the preparation included in your quote before work begins.",
  },
  {
    q: "How should I care for a coated vehicle?",
    a: "Follow the care instructions for the coating used. Regular gentle washing and timely removal of contaminants can help maintain its appearance and performance.",
  },
  {
    q: "Is mobile ceramic coating available?",
    a: "Contact us with your location and vehicle details. We’ll confirm the available appointment options and any conditions needed for the service.",
  },
] as const;

const packages = [
  {
    name: "Level 1",
    price: "$999",
    includes: ["Exterior paint decontamination", "One-step gloss enhancement", "One-year ceramic coating"],
  },
  {
    name: "Level 2",
    price: "$1,299",
    includes: ["Exterior paint decontamination", "One- to two-step paint correction, depending on paint condition", "Three-year ceramic coating"],
  },
  {
    name: "Level 3",
    price: "$1,599",
    includes: ["Exterior paint decontamination", "Two- to three-step paint correction, depending on paint condition"],
  },
] as const;

const related = [
  {
    key: "Paint Correction",
    description: "Improve the appearance of suitable paint imperfections before applying protection.",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80",
  },
  {
    key: "Exterior Detailing",
    description: "Clean and care for the exterior as part of your regular maintenance routine.",
    img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1600&q=80",
  },
  {
    key: "Window Tint",
    description: "Explore window film for privacy and heat and UV reduction.",
    img: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1600&q=80",
  },
] as const;

export default function CeramicCoatingPage() {
  return (
    <main className="relative bg-ink text-off grain">
      <Nav />
      <SectionNav items={sectionItems} />

      {/* Hero */}
      <section id="service-home" className="relative isolate overflow-hidden pt-28 md:pt-32">
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2400&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/80 to-ink" />
        <div className="pointer-events-none absolute -right-40 top-1/3 -z-10 h-[500px] w-[500px] rounded-full bg-red/20 blur-[160px]" />

        <div className="mx-auto max-w-[1600px] px-6 pb-24 pt-16 md:px-12 md:pb-32 md:pt-24">
          {/* Breadcrumb */}

          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-8">
              {/* <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
                <span className="h-px w-10 bg-red" />
                <span>Service · 01 / 06 · Flagship</span>
              </div> */}
              <h1 className="font-display text-[16vw] leading-[0.82] tracking-tight text-off md:text-[11vw]">
                CERAMIC
                <br className="md:hidden lg:block" />{" "}
                COATING<span className="text-red">.</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg text-off/85 md:text-xl">
                Protect your vehicle’s finish and enjoy a glossier appearance with a professionally
                applied ceramic coating. Contact us to discuss your vehicle, preparation needs,
                and available options.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="btn-sweep group flex items-center gap-3 bg-red px-7 py-5 text-xs font-semibold uppercase tracking-[0.3em] text-white"
                >
                  Request a Ceramic Coating Quote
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

      {/* What it is */}
      <section id="protection" className="relative overflow-hidden bg-ink py-24 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-6 md:grid-cols-12 md:gap-10 md:px-12">
          <div className="relative md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden border border-steel/50">
              <Image
                src="https://images.unsplash.com/photo-1486496572940-2bb2341fdbdf?auto=format&fit=crop&w=1600&q=80"
                alt="Ceramic application in a controlled studio"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <span className="absolute left-4 top-4 h-4 w-4 border-l-2 border-t-2 border-red" />
              <span className="absolute right-4 top-4 h-4 w-4 border-r-2 border-t-2 border-red" />
              <span className="absolute left-4 bottom-4 h-4 w-4 border-l-2 border-b-2 border-red" />
              <span className="absolute right-4 bottom-4 h-4 w-4 border-r-2 border-b-2 border-red" />
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
              <span className="h-px w-10 bg-red" />
              <span>What it is</span>
            </div>
            <h2 className="text-off">
              WHAT DOES CERAMIC COATING
              <br className="md:hidden lg:block" />{" "}
              DO?
              <span className="text-red">.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-silver md:text-lg">
              A ceramic coating adds a protective layer to a prepared vehicle surface. It can
              enhance gloss, help water bead, and make dirt easier to remove during routine
              washing. Coatings do not make paint scratch-proof or eliminate the need for regular
              care. Results and durability depend on the product, preparation, use, and maintenance.
            </p>

            <ul className="mt-10 grid gap-6 border-l border-red pl-6 md:grid-cols-2">
              {[
                {
                  t: "Gloss",
                  d: "Enhance the appearance of your vehicle’s finish.",
                },
                {
                  t: "Water repellency",
                  d: "Help water bead on the coated surface.",
                },
                {
                  t: "Easier cleaning",
                  d: "Make routine washing easier when the coating is maintained.",
                },
                {
                  t: "Environmental exposure",
                  d: "Help protect the finish from some environmental contaminants. Remove bird droppings and other contaminants promptly.",
                },
              ].map((row) => (
                <li key={row.t}>
                  <div className="font-display text-xl tracking-wide text-off md:text-2xl">
                    {row.t}
                  </div>
                  <p className="mt-1 text-sm text-silver md:text-base">{row.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="packages" className="relative overflow-hidden bg-carbon py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <h2 className="text-off">FIND THE RIGHT COATING FOR YOUR VEHICLE<span className="text-red">.</span></h2>
          <p className="mt-6 max-w-2xl text-base text-silver md:text-lg">The right coating depends on your vehicle’s condition, how you use it, and the level of preparation you want. We’ll discuss the available options and provide a quote based on your needs.</p>
          <div className={styles.packages}>
            {packages.map((item) => (
              <article key={item.name} className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.label}>Ceramic coating</span>
                  <h3 className={styles.name}>{item.name}</h3>
                </div>
                <div className={styles.priceBlock}>
                  <span className={styles.priceLabel}>Starting at</span>
                  <p className={styles.price}>{item.price}</p>
                </div>
                <div className={styles.inclusions}>
                  <p className={styles.inclusionsLabel}>What’s included</p>
                  <ul className={styles.list}>
                  {item.includes.map((detail) => (
                    <li key={detail}>
                      <span aria-hidden="true" className={styles.check}>✓</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                  </ul>
                </div>
                <a href="#contact" className={styles.quote}>Get a Quote <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Protocol */}
      <CeramicProtocol />

      {/* Gallery */}
      <section id="gallery" className="relative bg-carbon py-24 md:py-28">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
                <span className="h-px w-10 bg-red" />
                <span>Ceramic coating gallery</span>
              </div>
              <h2 className="text-off">
                CERAMIC COATING GALLERY.
              </h2>
              <p className="mt-4 text-silver">Explore images related to ceramic coating and vehicle finish care.</p>
              <Link href={"/#work" as never} className="mt-4 inline-block text-off hover:text-red">View Gallery</Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {[
              {
                src: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1600&q=80",
                tag: "Ceramic coating",
              },
              {
                src: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
                tag: "Vehicle care",
              },
              {
                src: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1600&q=80",
                tag: "Ceramic coating",
              },
              {
                src: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1600&q=80",
                tag: "Vehicle care",
              },
              {
                src: "https://images.unsplash.com/photo-1526726538690-5cbf956ae2fd?auto=format&fit=crop&w=1600&q=80",
                tag: "Paint care",
              },
              {
                src: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80",
                tag: "Vehicle care",
              },
            ].map((shot) => (
              <a
                key={shot.src}
                href="#contact"
                className="group relative isolate col-span-1 block overflow-hidden"
              >
                <div className="relative aspect-[4/3] md:aspect-[16/10]">
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-red/0 mix-blend-overlay transition-colors duration-500 group-hover:bg-red/40" />

                  {/* Red light sweep */}
                  <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-red/50 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]" />

                  {/* Corner marks */}
                  <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-off/70 transition-all duration-500 group-hover:border-red group-hover:h-5 group-hover:w-5" />
                  <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-off/70 transition-all duration-500 group-hover:border-red group-hover:h-5 group-hover:w-5" />
                  <span className="absolute right-3 bottom-3 h-3 w-3 border-r border-b border-off/70 transition-all duration-500 group-hover:border-red group-hover:h-5 group-hover:w-5" />
                  <span className="absolute left-3 bottom-3 h-3 w-3 border-l border-b border-off/70 transition-all duration-500 group-hover:border-red group-hover:h-5 group-hover:w-5" />

                  {/* <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.3em] text-off">
                    Frame {String(i + 1).padStart(2, "0")}
                  </span> */}

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
                    <span className="font-display text-sm tracking-wider text-off md:text-base">
                      {shot.tag}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center border border-off/70 bg-ink/60 text-off opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 translate-x-3">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="relative bg-ink py-24 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-6 md:grid-cols-12 md:gap-10 md:px-12">
          <div className="md:col-span-5">
            <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
              <span className="h-px w-10 bg-red" />
              <span>Common questions</span>
            </div>
            <h2 className="text-off">
              CERAMIC COATING
              <br className="md:hidden lg:block" />{" "}
              FAQS<span className="text-red">.</span>
            </h2>
            <p className="mt-6 max-w-md text-base text-silver md:text-lg">
              Learn more about coating durability, preparation, and aftercare.
            </p>
          </div>

          <div className="md:col-span-7">
            <ul className="divide-y divide-steel/40 border-y border-steel/40">
              {faqs.map((f, i) => (
                <li key={f.q} className="group py-6 md:py-7">
                  <details className="group/row">
                    <summary className="flex cursor-pointer items-start justify-between gap-8 text-left">
                      <div className="flex items-start gap-4">
                        <span className="font-mono text-xs text-red">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-2xl tracking-wide text-off md:text-3xl">
                          {f.q}
                        </h3>
                      </div>
                      <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-steel text-off transition-all duration-500 group-open/row:border-red group-open/row:bg-red group-open/row:rotate-45">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </summary>
                    <p className="ml-10 mt-4 max-w-2xl text-base leading-relaxed text-silver md:text-lg">
                      {f.a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Related services */}
      <section id="related-services" className={relatedStyles.section}>
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
                <span className="h-px w-10 bg-red" />
                <span>Related services</span>
              </div>
              <h2 className="text-off">
                RELATED SERVICES.
              </h2>
            </div>
            <Link
              href={"/#services" as never}
              className="hidden items-center gap-3 text-xs uppercase tracking-[0.3em] text-off hover:text-red md:inline-flex"
            >
              <span className="h-px w-10 bg-red" />
              Ask About Related Services
            </Link>
          </div>

          <div className={relatedStyles.grid}>
            {related.map(({ key, img, description }) => {
              const s = services.find((x) => x.name === key)!;
              return (
                <Link
                  key={s.id}
                  href={"/#services" as never}
                  className={relatedStyles.card}
                >
                  <div className={relatedStyles.image}>
                    <Image
                      src={img}
                      alt={s.name}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className={relatedStyles.photo}
                    />
                  </div>
                  <div className={relatedStyles.content}>
                    <h3 className={relatedStyles.title}>{s.short}</h3>
                    <p className={relatedStyles.description}>{description}</p>
                    <span className={relatedStyles.arrow} aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="square" />
                      </svg>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Contact />

      <Footer />
    </main>
  );
}
