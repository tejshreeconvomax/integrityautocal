import type { Metadata } from "next";
import Image from "next/image";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import Contact from "../components/Contact";
import { business, testimonials } from "../data/business";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Integrity Auto Salon | South Bay Auto Detailing",
  description: "Contact Integrity Auto Salon for ceramic coating, paint correction, mobile auto detailing, and window tinting in the South Bay. Call 323-688-8846.",
  keywords: ["auto detailing South Bay", "mobile auto detailing South Bay", "ceramic coating quote", "paint correction services"],
  alternates: { canonical: "/contact-us" },
};

const steps = [
  ["01", "Share Your Requirements", "Tell us about your vehicle, your location, and the services you need."],
  ["02", "Receive a Personalized Quote", "We'll review your requirements, explain your options, and provide a quote suited to your vehicle."],
  ["03", "Schedule Your Service", "When you're ready, we'll coordinate a convenient appointment and confirm the details."],
] as const;

const faqs = [
  ["How do I get a quote?", "Complete our contact form or call/text us at 323-688-8846. Share your vehicle details and the services you're interested in so we can provide a personalized quote."],
  ["Do you offer mobile auto detailing?", "Yes. Integrity Auto Salon offers mobile detailing services across the South Bay. Contact us to confirm availability for your location and requested service."],
  ["What services do you offer?", "We offer ceramic coating, paint correction, interior detailing, exterior detailing, window tinting, and boat detailing."],
  ["How much does auto detailing cost?", "Pricing depends on your vehicle's size, condition, and the services you select. Contact us for a quote tailored to your requirements."],
  ["What if I'm not sure which service my vehicle needs?", "Our team can help you understand the available options based on your vehicle's condition, appearance, and protection needs."],
  ["How do I schedule an appointment?", "Request an appointment through this form or call/text us directly. We'll coordinate a suitable time based on availability."],
  ["What areas do you serve?", "We serve Redondo Beach, Hermosa Beach, Manhattan Beach, Palos Verdes, Rancho Palos Verdes, Rolling Hills, and Torrance."],
] as const;

function Icon({ type }: { type: "phone" | "mail" | "clock" | "pin" }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (type === "phone") return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...common} d="M21 16.7v2.5a1.8 1.8 0 0 1-2 1.8A17.8 17.8 0 0 1 3 5a1.8 1.8 0 0 1 1.8-2H7.3a1.8 1.8 0 0 1 1.7 1.2l.8 2.4a1.8 1.8 0 0 1-.4 1.9L8.1 9.8a14 14 0 0 0 6.1 6.1l1.3-1.3a1.8 1.8 0 0 1 1.9-.4l2.4.8a1.8 1.8 0 0 1 1.2 1.7Z" /></svg>;
  if (type === "mail") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect {...common} x="3" y="5" width="18" height="14" rx="2" /><path {...common} d="m4 7 8 6 8-6" /></svg>;
  if (type === "clock") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle {...common} cx="12" cy="12" r="8.5" /><path {...common} d="M12 7v5l3.5 2" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path {...common} d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle {...common} cx="12" cy="10" r="2.5" /></svg>;
}

export default function ContactUsPage() {
  const schema = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "ContactPage", name: "Contact Integrity Auto Salon", url: "https://integrityautocal.com/contact-us" },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://integrityautocal.com" }, { "@type": "ListItem", position: 2, name: "Contact Us", item: "https://integrityautocal.com/contact-us" }] },
    ]
  };

  return <main className={`${styles.contactPage} overflow-hidden bg-ink text-off`}>
    <Nav />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

    <section className={styles.hero}>
      <Image src="/white-porsche.webp" alt="White Porsche after detailing" fill priority sizes="100vw" className={styles.heroImage} />
      <div className={styles.heroOverlay} />
      <div className={styles.heroContent}>
        <p className="flex items-center gap-3 text-sm uppercase tracking-[.32em] text-off/80"><span className="h-px w-10 bg-red" />Contact Us</p>
        <h1 className={styles.heroTitle}><span>LET&apos;S TALK ABOUT</span><span className="text-red">YOUR VEHICLE.</span></h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-off/90 md:text-lg">Looking for professional ceramic coating, paint correction, auto detailing, or window tinting in the South Bay? Contact Integrity Auto Salon to discuss your vehicle, request a personalized quote, or schedule an appointment.</p>
        <div className="mt-7 flex flex-wrap gap-3"><a href="#contact" className="inline-flex min-h-13 items-center justify-center rounded-md bg-red px-6 text-sm font-bold uppercase tracking-[.14em] text-white transition hover:bg-[#ff1b16]">Request a Quote</a><a href={business.phoneHref} className="inline-flex min-h-13 items-center justify-center rounded-md border border-white/40 bg-black/20 px-6 text-sm font-bold uppercase tracking-[.14em] text-white transition hover:border-red hover:text-red">Call {business.phone}</a></div>
      </div>
    </section>
    <Contact />

    <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 md:py-28">
      <div className="max-w-2xl">
        <p className="text-sm uppercase tracking-[.3em] text-red">Contact Details</p>
        <h2 className="mt-4 text-white">GET IN TOUCH.</h2>
        <p className="mt-5 text-lg leading-8 text-silver">Have a question about our services, pricing, or appointment availability? Reach out to Integrity Auto Salon. We&apos;re happy to help.</p>
      </div>
      <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15 md:grid-cols-2 lg:grid-cols-4">
      <a href={business.phoneHref} className="group bg-[#101010] p-7 transition hover:bg-red">
        <span className="block h-8 w-8 text-red transition group-hover:text-white"><Icon type="phone" /></span>
        <h3 className="mt-8 text-3xl text-white">CALL OR TEXT US</h3>
        <p className="mt-4 font-display text-3xl text-white">{business.phone}</p>
        <p className="mt-2 text-base text-silver group-hover:text-white/85">Discuss your vehicle or schedule an appointment.</p>
      </a>
      <a href={business.emailHref} className="group bg-[#101010] p-7 transition hover:bg-red">
        <span className="block h-8 w-8 text-red transition group-hover:text-white"><Icon type="mail" /></span>
        <h3 className="mt-8 text-3xl text-white">EMAIL US</h3>
        <p className="mt-4 break-all text-lg font-semibold text-white">{business.email}</p>
        <p className="mt-2 text-base text-silver group-hover:text-white/85">Send us your questions or service requirements.</p>
      </a>
      <div className="bg-[#101010] p-7">
        <span className="block h-8 w-8 text-red"><Icon type="clock" /></span>
        <h3 className="mt-8 text-3xl text-white">BUSINESS HOURS</h3>
        <p className="mt-4 text-lg font-semibold text-white">Monday – Sunday</p>
        <p className="mt-2 text-base text-silver">9:00 AM – 6:00 PM</p>
      </div>
      <div className="bg-[#101010] p-7">
        <span className="block h-8 w-8 text-red"><Icon type="pin" /></span>
        <h3 className="mt-8 text-3xl text-white">SERVICE COVERAGE</h3>
        <p className="mt-4 text-lg font-semibold text-white">South Bay, California</p>
        <p className="mt-2 text-base text-silver">Mobile detailing available. Contact us to confirm availability.</p>
      </div>
    </div>
    </section>

    {/* <section className={`${styles.process} border-y border-white/10 bg-[#111] px-6 py-20 md:px-12 md:py-28`}>
      <div className="mx-auto max-w-[1440px]">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[.3em] text-red">What Happens Next?</p>
          <h2 className="mt-4 text-white">FROM YOUR ENQUIRY TO YOUR APPOINTMENT.</h2>
          <p className="mt-5 text-lg text-silver">Getting professional care for your vehicle is simple.</p>
        </div>
        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <div className="absolute left-[16.5%] right-[16.5%] top-6 hidden h-px bg-red/70 md:block" />
          {steps.map(([number, title, body]) => (
            <article key={number} className="relative">
              <span className="relative z-10 inline-flex h-13 w-13 items-center justify-center rounded-full border border-red bg-[#111] font-mono text-lg font-bold text-red">
                {number}
              </span>
              <h3 className="mt-7 text-4xl text-white">{title}</h3>
              <p className="mt-4 max-w-sm text-base leading-7 text-silver">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section> */}

    <section className={`${styles.reviews} border-y border-white/10 px-6 py-20 text-center md:px-12 md:py-28`}>
      <p className="text-sm uppercase tracking-[.3em] text-red">Customer Reviews</p>
      <h2 className="mx-auto mt-4 max-w-6xl text-white">TRUSTED BY VEHICLE OWNERS<br className="hidden md:block" /> ACROSS THE SOUTH BAY.</h2>
      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-silver">
        Discover what our customers have to say about their experience with our detailing, paint correction, and vehicle protection services.
      </p>
      <div className="mx-auto mt-12 grid max-w-[1600px] gap-5 text-left md:grid-cols-2 xl:grid-cols-4">
        {testimonials.map((review) => (
          <blockquote key={review.name} className="relative flex h-full flex-col overflow-hidden border border-white/15 bg-black/65 p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-red/70 md:p-8">
            <span aria-hidden="true" className="absolute right-6 top-2 font-display text-8xl leading-none text-white/5">”</span>
            <span className="mb-6 h-1 w-10 bg-red" />
            <p className="relative flex-1 text-base leading-8 text-off/90">“{review.body}”</p>
            <footer className="mt-8 border-t border-white/15 pt-5">
              <div className="font-display text-2xl tracking-wide text-white">{review.name}</div>
              <div className="mt-1 text-sm text-silver">{review.date}</div>
            </footer>
          </blockquote>
        ))}
      </div>
      <a
        href="https://www.google.com/search?q=Integrity+Auto+Salon+Redondo+Beach+reviews"
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex min-h-13 items-center rounded-md bg-red px-6 text-sm font-bold uppercase tracking-[.14em] text-white transition hover:bg-[#ff1b16]"
      >
        View Google Reviews
      </a>
    </section>

    <section className="border-y border-white/10 bg-[#0b0b0b] px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <div>
        <p className="flex items-center gap-3 text-sm uppercase tracking-[.3em] text-silver"><span className="h-px w-10 bg-red" />Answers, Before You Book</p>
        <h2 className="mt-6 text-white">FREQUENTLY ASKED <span className="text-red">QUESTIONS.</span></h2>
        <p className="mt-6 max-w-md text-lg leading-8 text-silver">Have questions before scheduling your service? Here are answers to some common enquiries.</p>
        <a href={business.phoneHref} className="mt-8 inline-flex min-h-13 items-center rounded-md border border-white/30 px-6 text-sm font-bold uppercase tracking-[.14em] text-white transition hover:border-red hover:text-red">Call {business.phone}</a>
      </div>
      <div className="divide-y divide-white/15 border-y border-white/15">
        {faqs.map(([question, answer]) => (
          <details key={question} className="group px-2 py-5 transition-colors open:bg-white/[.03] sm:px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-white marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red">
              <span>{question}</span>
              <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-red/70 text-2xl font-normal text-red transition group-open:rotate-45 group-open:bg-red group-open:text-white">+</span>
            </summary>
            <p className="max-w-3xl pb-1 pr-12 pt-4 text-base leading-7 text-off/75">{answer}</p>
          </details>
        ))}
      </div>
      </div>
    </section>

    <Footer />
  </main>;
}
