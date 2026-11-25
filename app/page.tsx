import type { Metadata } from "next";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import ServiceList from "./components/ServiceList";
import Stats from "./components/Stats";
import Manifesto from "./components/Manifesto";
import WorkGrid from "./components/WorkGrid";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Areas from "./components/Areas";
import CTABanner from "./components/CTABanner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SectionNav from "./components/SectionNav";

export const metadata: Metadata = {
  title: "Integrity Auto Salon — Performance · Ceramic Coating, Paint Correction, Detail",
  description:
    "Built for the obsessed. Redondo Beach's reference studio for ceramic coating, paint correction, detail, tint and marine care.",
};

export default function HomePage() {
  return (
    <main className="relative bg-ink text-off xl:pr-14">
      <Nav />
      <SectionNav />
      <Hero />
      <Marquee
        items={[
          "CERAMIC COATING",
          "PAINT CORRECTION",
          "INTERIOR DETAILING",
          "EXTERIOR DETAILING",
          "WINDOW TINT",
          "MARINE CARE",
        ]}
      />
      <ServiceList />
      <Stats />
      <Manifesto />
      <WorkGrid />
      <Process />
      <Testimonials />
      <Areas />
      <CTABanner />
      <Contact />
      <Footer />
    </main>
  );
}
