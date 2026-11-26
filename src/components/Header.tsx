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
  { href: site.resumeUrl, label: "Resume" },
  { href: "#contact", label: "Contact" },
] as const;

export default function Header() {
  const [pastHero, setPastHero] = useState(false);

  useLayoutEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;

    const trigger = ScrollTrigger.create({
      trigger: hero,
      start: "bottom top",
      onEnter: () => setPastHero(true),
      onLeaveBack: () => setPastHero(false),
    });

    return () => trigger.kill();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 bg-bg transition-colors ${
        pastHero ? "border-b border-line" : "border-b border-transparent"
      }`}
    >
      <div className="content-wrap flex flex-wrap items-center justify-between gap-4 py-6">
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