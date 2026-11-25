"use client";

import { useEffect, useState } from "react";

type IconName = "home" | "spark" | "shield" | "grid" | "steps" | "star" | "pin" | "message";

export type SectionNavItem = {
  id: string;
  label: string;
  icon: IconName;
};

const sections: readonly SectionNavItem[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "services", label: "Services", icon: "spark" },
  { id: "stats", label: "Studio numbers", icon: "steps" },
  { id: "why-choose", label: "Why choose us", icon: "shield" },
  { id: "work", label: "Recent work", icon: "grid" },
  { id: "process", label: "Our process", icon: "steps" },
  { id: "reviews", label: "Reviews", icon: "star" },
  { id: "areas", label: "Service areas", icon: "pin" },
  { id: "protect", label: "Protect your vehicle", icon: "spark" },
  { id: "contact", label: "Request a quote", icon: "message" },
] as const;

export default function SectionNav({ items = sections }: { items?: readonly SectionNavItem[] }) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const targets = items.map(({ id }) => document.getElementById(id)).filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside aria-label="Page sections" className="pointer-events-none fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <nav className="pointer-events-auto flex flex-col overflow-visible border-y border-l border-white/15 bg-[#080808]/95 shadow-[-12px_12px_30px_rgba(0,0,0,.3)] backdrop-blur-md">
        {items.map((section, index) => {
          const isActive = active === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(event) => scrollToSection(event, section.id)}
              aria-current={isActive ? "location" : undefined}
              className={`group relative flex h-11 w-11 items-center justify-center border-white/10 text-off transition-colors duration-300 ${index > 0 ? "border-t" : ""} ${isActive ? "bg-red text-white" : "hover:bg-red/15 hover:text-red"}`}
            >
              <span className="h-5 w-5"><RailIcon name={section.icon} /></span>
              <span className="absolute right-full top-0 flex h-full w-0 items-center overflow-hidden whitespace-nowrap border-y border-l border-transparent bg-[#111]/98 px-0 text-[10px] font-bold uppercase tracking-[0.18em] text-white opacity-0 shadow-[-12px_8px_26px_rgba(0,0,0,.28)] transition-all duration-300 group-hover:w-40 group-hover:border-red/60 group-hover:px-4 group-hover:opacity-100">
                {section.label}
              </span>
              <span className="sr-only">{section.label}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

function RailIcon({ name }: { name: IconName }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "home") return <svg viewBox="0 0 24 24"><path {...common} d="m3 10 9-7 9 7v10H3V10Z" /><path {...common} d="M9 20v-6h6v6" /></svg>;
  if (name === "spark") return <svg viewBox="0 0 24 24"><path {...common} d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /><path {...common} d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z" /></svg>;
  if (name === "shield") return <svg viewBox="0 0 24 24"><path {...common} d="M12 3 20 6v5c0 5-3.3 8.4-8 10-4.7-1.6-8-5-8-10V6l8-3Z" /><path {...common} d="m8.5 12 2.2 2.2 4.8-4.8" /></svg>;
  if (name === "grid") return <svg viewBox="0 0 24 24"><rect {...common} x="3" y="3" width="7" height="7" /><rect {...common} x="14" y="3" width="7" height="7" /><rect {...common} x="3" y="14" width="7" height="7" /><rect {...common} x="14" y="14" width="7" height="7" /></svg>;
  if (name === "steps") return <svg viewBox="0 0 24 24"><path {...common} d="M4 19h16M4 14h11M4 9h7M4 4h3" /></svg>;
  if (name === "star") return <svg viewBox="0 0 24 24"><path {...common} d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2-4.5-4.4 6.2-.9L12 3Z" /></svg>;
  if (name === "pin") return <svg viewBox="0 0 24 24"><path {...common} d="M20 10c0 5.2-8 11-8 11S4 15.2 4 10a8 8 0 1 1 16 0Z" /><circle {...common} cx="12" cy="10" r="2.5" /></svg>;
  return <svg viewBox="0 0 24 24"><path {...common} d="M20 15a4 4 0 0 1-4 4H9l-5 3v-7a4 4 0 0 1-2-3.5V8a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v7Z" /><path {...common} d="M7 10h.01M12 10h.01M17 10h.01" /></svg>;
}
