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
  // Hidden while the hero heading is in view so the same name is not shown twice.
  // Starts hidden because Header is only used on the home page, which always has a hero.
  const [showNavName, setShowNavName] = useState(false);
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
  useLayoutEffect(() => {
    const heading = document.getElementById("hero-heading");
    if (!heading) {
      // Header is also a fallback if reused without a hero (case pages have their own bar).
      const id = requestAnimationFrame(() => setShowNavName(true));
      return () => cancelAnimationFrame(id);
    }
    const header = document.querySelector("header");
    const topInset = header?.offsetHeight ?? 80;
    const observer = new IntersectionObserver(
      ([entry]) => setShowNavName(!entry.isIntersecting),
      { root: null, rootMargin: `-${topInset}px 0px 0px 0px`, threshold: 0 },
    );
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);
  return (
    <header
      className={`boot-nav sticky top-0 z-40 transition-colors ${
        scrolled ? "bg-bg/85 backdrop-blur-md" : "bg-transparent"
      } ${pastHero ? "border-b border-hair" : "border-b border-transparent"}`}
    >
      <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-4 px-6 py-6">
        <Link
          href="#"
          aria-hidden={!showNavName}
          tabIndex={showNavName ? undefined : -1}
          className={`focus-ring text-lg font-semibold text-ink transition-opacity duration-[220ms] ease-out motion-reduce:transition-none ${
            showNavName ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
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
            <li>
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring text-muted transition-colors hover:text-ink"
              >
                Résumé
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}