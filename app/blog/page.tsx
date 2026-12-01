import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Areas from "../components/Areas";
import SectionNav, { type SectionNavItem } from "../components/SectionNav";
import { business } from "../data/business";
import { posts } from "../data/posts";

export const metadata: Metadata = {
  title: "Auto Care Blog | Integrity Auto Salon",
  description:
    "Read practical guides to ceramic coating, paint correction, and vehicle care from Integrity Auto Salon.",
};

const categories = [
  "All",
  "Ceramic Coating",
  "Paint Correction",
  "Comparisons",
  "Aftercare",
  "Protection",
];

const sectionItems: readonly SectionNavItem[] = [
  { id: "journal-home", label: "Journal", icon: "home" },
  { id: "articles", label: "Articles", icon: "grid" },
  { id: "subscribe", label: "Contact", icon: "message" },
  { id: "areas", label: "Service areas", icon: "pin" },
];

const indexCopy: Record<string, { title: string; excerpt: string }> = {
  "how-long-does-ceramic-coating-last": { title: "How Long Does Ceramic Coating Last?", excerpt: "Learn what affects coating durability and how to care for a coated vehicle." },
  "ceramic-coating-vs-wax-vs-ppf": { title: "Ceramic Coating vs. Wax vs. Paint Protection Film", excerpt: "Compare three approaches to protecting your vehicle’s finish and learn what each one is designed to do." },
  "5-signs-your-car-needs-paint-correction": { title: "5 Signs Your Car May Benefit From Paint Correction", excerpt: "Learn how to spot common paint imperfections and when to ask for an assessment." },
  "how-to-wash-ceramic-coated-car": { title: "How to Wash a Ceramic-Coated Car", excerpt: "Learn the basics of washing a coated vehicle and following its care instructions." },
  "salt-air-sun-coastal-la-paint-protection": { title: "Protecting Your Vehicle From Sun and Coastal Exposure", excerpt: "Explore practical ways to care for a vehicle exposed to sun, salt air, and everyday contaminants." },
  "best-ceramic-coating-in-redondo-beach": { title: "Choosing a Ceramic Coating Provider", excerpt: "Learn which questions to ask about preparation, product choice, aftercare, and your quote." },
};

export default function BlogPage() {
  const indexPosts = posts.map((post) => ({ ...post, ...indexCopy[post.slug] }));
  const featured = indexPosts.find((p) => p.live) ?? indexPosts[0];
  const rest = indexPosts.filter((p) => p.slug !== featured.slug);

  return (
    <main className="relative bg-ink text-off grain">
      <Nav />
      <SectionNav items={sectionItems} />

      {/* Hero */}
      <section id="journal-home" className="relative overflow-hidden pt-28 md:pt-32">
        <div className="pointer-events-none absolute -right-32 top-0 h-[480px] w-[480px] rounded-full bg-red/15 blur-[160px]" />

        <div className="mx-auto max-w-[1600px] px-6 pb-14 pt-14 md:px-12 md:pb-20 md:pt-20">

          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
                <span className="h-px w-10 bg-red" />
                <span>Blog · Auto care tips and advice</span>
              </div>
              <h1 className="font-display text-[14vw] leading-[0.86] tracking-tight text-off md:text-[9vw]">
                AUTO CARE
                <br className="md:hidden lg:block" />{" "}
                BLOG<span className="text-red">.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base text-silver md:text-lg">
                Practical information to help you understand ceramic coatings, paint correction,
                and vehicle care.
              </p>
            </div>

            <aside className="md:col-span-4">
              <div className="border border-steel/60 bg-carbon/80 p-5 backdrop-blur">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-silver">
                  <span>Index</span>
                  <span>
                    {posts.length} entries · {new Date().getFullYear()}
                  </span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <li key={c}>
                      <span className="site-tag inline-block border border-steel px-3 py-1.5 font-mono uppercase text-off">
                        {c}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Featured + grid */}
      <section id="articles" className="relative bg-ink py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          {/* Featured */}
          <article className="group relative isolate mb-12 overflow-hidden border border-steel/50">
            <Link
              href={
                (featured.live
                  ? `/blog/${featured.slug}`
                  : "/blog") as never
              }
              className="grid grid-cols-1 md:grid-cols-12"
              aria-label={featured.title}
            >
              <div className="relative md:col-span-7">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={featured.cover}
                    alt={featured.title}
                    fill
                    priority
                    sizes="(min-width: 768px) 55vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-ink/80 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-red/0 mix-blend-overlay transition-colors duration-500 group-hover:bg-red/20" />
                  <span className="absolute left-4 top-4 h-4 w-4 border-l-2 border-t-2 border-red" />
                  <span className="absolute right-4 top-4 h-4 w-4 border-r-2 border-t-2 border-red" />
                  <span className="absolute left-10 top-10 flex items-center gap-2 bg-ink/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-off backdrop-blur">
                    <span className="h-1.5 w-1.5 bg-red pulse-dot" />
                    Featured
                  </span>
                </div>
              </div>

              <div className="relative flex flex-col justify-between gap-10 bg-carbon p-7 md:col-span-5 md:p-10">
                <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
                <div>
                  <div className="mb-4 flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-silver">
                    <span className="text-red">●</span>
                    <span>{featured.category}</span>
                    <span className="h-px w-6 bg-steel" />
                    <span>{featured.date}</span>
                  </div>
                  <h2 className="font-display text-3xl leading-tight tracking-wide text-off md:text-5xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-silver md:text-lg">
                    {featured.excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-off transition-colors duration-500 group-hover:text-red">
                  <span className="inline-flex items-center gap-3">
                    <span className="h-px w-10 bg-red transition-all duration-500 group-hover:w-20" />
                    Read Article
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-off/50 text-off transition-all duration-500 group-hover:border-red group-hover:bg-red group-hover:text-white group-hover:rotate-45">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </article>

          {/* Grid */}
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={
                    (p.live
                      ? `/blog/${p.slug}`
                      : "/blog") as never
                  }
                  className={`group relative isolate flex h-full flex-col overflow-hidden border border-steel/50 bg-carbon transition-all duration-500 ease-out hover:-translate-y-2 hover:border-red hover:[box-shadow:0_30px_80px_-20px_rgba(225,6,0,0.35)] ${
                    !p.live ? "opacity-80" : ""
                  }`}
                  aria-label={p.title}
                >
                  <span className="pointer-events-none absolute inset-x-0 top-0 z-20 h-0.5 origin-left scale-x-0 bg-red transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.cover}
                      alt={p.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover grayscale transition-all duration-[1200ms] ease-out group-hover:scale-110 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute inset-0 bg-red/0 mix-blend-overlay transition-colors duration-500 group-hover:bg-red/30" />
                    <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-red/50 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]" />
                    <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-off/70 transition-all duration-500 group-hover:border-red group-hover:h-5 group-hover:w-5" />
                    <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-off/70 transition-all duration-500 group-hover:border-red group-hover:h-5 group-hover:w-5" />
                    <span className="absolute left-9 top-9 bg-ink/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-off backdrop-blur">
                      {String(i + 2).padStart(2, "0")}
                    </span>
                    {!p.live && (
                      <span className="absolute right-3 top-3 ml-2 border border-off/60 bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-off backdrop-blur">
                        Coming soon
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                    <div>
                      <div className="mb-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-silver">
                        <span className="text-red">●</span>
                        <span>{p.category}</span>
                      </div>
                      <h3 className="font-display text-2xl leading-tight tracking-wide text-off md:text-[26px]">
                        {p.title}
                      </h3>
                      <p className="mt-3 text-sm text-silver transition-colors duration-500 group-hover:text-off/90">
                        {p.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-steel/40 pt-4 text-[11px] uppercase tracking-[0.3em] text-silver">
                      <span>{p.live ? p.date : "Coming soon"}</span>
                      <span className="inline-flex items-center gap-2 text-off transition-colors duration-500 group-hover:text-red">
                        {p.live ? "Read Article" : "Coming soon"}
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M13 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="subscribe" className="relative border-y border-steel/50 bg-carbon py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <h2 className="text-off">Have a Vehicle Care Question?</h2>
          <p className="mt-4 max-w-xl text-silver">Contact us to discuss ceramic coating, paint correction, or detailing.</p>
          <Link href={"/#contact" as never} className="btn-sweep mt-6 inline-flex bg-red px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">Contact Us</Link>
          <p className="mt-4 text-silver">Have a question about your vehicle? Call <a href={business.phoneHref} className="text-off hover:text-red">{business.phone}</a> or request a quote.</p>
        </div>
      </section>

      {/* CTA strip */}
      {/* <section id="subscribe" className="relative border-y border-steel/50 bg-carbon py-14 md:py-20">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red/10 blur-[160px]" />
        <div className="mx-auto grid max-w-[1600px] items-center gap-8 px-6 md:grid-cols-12 md:px-12">
          <div className="md:col-span-8">
            <div className="mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
              <span className="h-px w-10 bg-red" />
              <span>Shop subscription</span>
            </div>
            <h2 className="font-display text-4xl leading-[0.95] tracking-tight text-off md:text-6xl">
              GET AUTO CARE TIPS
              <br className="md:hidden lg:block" />{" "}
              BY EMAIL<span className="text-red">.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm text-silver md:text-base">
              A short email when something new goes up. No sales funnels, no filler.
            </p>
          </div>
          <form className="flex gap-2 md:col-span-4">
            <input
              type="email"
              required
              placeholder="you@domain.com"
              className="caret-red w-full border border-steel bg-ink px-4 py-4 text-base text-off outline-none transition-colors placeholder:text-silver/60 focus:border-red"
            />
            <button
              type="submit"
              className="btn-sweep inline-flex items-center gap-2 bg-red px-6 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-white"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section> */}

      {/* Note */}
      {/* <section id="archive-note" className="relative bg-ink py-16">
        <div className="mx-auto max-w-[1600px] px-6 text-center md:px-12">
          <p className="mx-auto max-w-xl text-sm uppercase tracking-[0.3em] text-silver">
            + More entries migrating from the archive. For something that can&apos;t wait,{" "}
            <a href={business.phoneHref} className="text-off hover:text-red">
              call the shop
            </a>{" "}
            or{" "}
            <Link href={"/#contact" as never} className="text-off hover:text-red">
              send a note
            </Link>
            .
          </p>
        </div>
      </section> */}

      <Areas />
      <Footer />
    </main>
  );
}
