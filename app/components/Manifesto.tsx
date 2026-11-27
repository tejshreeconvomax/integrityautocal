import Image from "next/image";

const pillars = [
  {
    kicker: "/ 01",
    title: "Your vehicle.",
    body: "Your vehicle’s condition and your goals should guide the work.",
  },
  {
    kicker: "/ 02",
    title: "Your options.",
    body: "Integrity Auto Salon offers services for routine care, paint improvement, and longer-term protection.",
  },
  {
    kicker: "/ 03",
    title: "Your goals.",
    body: "Tell us what you would like to address, and we’ll help you understand the available options.",
  },
];

export default function Manifesto() {
  return (
    <section id="why-choose" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-6 md:px-12 lg:grid-cols-12 lg:gap-10">
        {/* Image column */}
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-[16/8] lg:aspect-[4/5]">
            <Image
              src="/auto-detailing-equipment.webp"
              alt="Auto detailing supplies and equipment arranged for a service"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
          </div>
          {/* <div className="absolute -bottom-6 -right-6 hidden items-center gap-3 bg-red px-6 py-4 md:flex">
            <span className="font-display text-3xl text-white">7</span>
            <span className="text-[11px] uppercase leading-tight tracking-[0.25em] text-white">
              Years<br />of coating<br />systems
            </span>
          </div> */}
          {/* <div className="absolute left-5 top-5 flex items-center gap-2 bg-ink/80 px-3 py-1.5 text-[10px] uppercase tracking-[0.3em] text-off backdrop-blur">
            <span className="h-1.5 w-1.5 bg-red pulse-dot" />
            Live from the shop
          </div> */}
        </div>

        {/* Copy column */}
        <div className="lg:col-span-7">
          <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-silver">
            <span className="h-px w-10 bg-red" />
            <span>Why choose Integrity</span>
          </div>
          <h2 className="font-display text-5xl leading-[0.9] tracking-tight text-off md:text-[5.5vw]">
            VEHICLE CARE WITH
            <br className="md:hidden lg:block" />{" "}
            ATTENTION TO DETAIL
            <span className="text-red">.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-silver md:text-lg">
            Your vehicle’s condition and your goals should guide the work. Tell us what you
            would like to address, and we’ll help you understand the available options.
          </p>

          <ul className="mt-10 space-y-6 border-l border-steel/60">
            {pillars.map((p) => (
              <li key={p.title} className="group grid grid-cols-12 items-start gap-6 pl-6">
                <span className="col-span-2 font-mono text-sm text-red md:col-span-1">
                  {p.kicker}
                </span>
                <div className="col-span-10 md:col-span-11">
                  <h3 className="font-display text-2xl tracking-wide text-off md:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm text-silver md:text-base">
                    {p.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
