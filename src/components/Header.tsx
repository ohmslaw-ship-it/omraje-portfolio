"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import { site } from "@/content/site";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export default function Header() {
  const [pastHero, setPastHero] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useLayoutEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const heroTrigger = ScrollTrigger.create({
      trigger: hero,
      start: "bottom top",
      onEnter: () => setPastHero(true),
      onLeaveBack: () => setPastHero(false),
    });

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      heroTrigger.kill();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`boot-nav sticky top-0 z-40 transition-colors ${
        scrolled ? "bg-bg" : "bg-transparent"
      } ${pastHero ? "border-b border-hair" : "border-b border-transparent"}`}
    >
      <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-4 px-6 py-6">
        <Link href="#" className="focus-ring text-lg font-semibold text-ink">
          {site.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="focus-ring text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}