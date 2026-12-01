import Link from "next/link";
import type { CSSProperties } from "react";
import Spotlight from "@/components/Spotlight";
import { site } from "@/content/site";

export default function Hero() {
  return (
    <section id="hero" className="relative isolate border-b border-hair">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-[76px] bottom-0 -z-10 overflow-hidden"
      >
        <Spotlight />
      </div>
      <div className="mx-auto w-full max-w-[1100px] px-6 pt-16 pb-[88px] sm:pt-28 sm:pb-[136px]">
        <div className="flex max-w-[714px] flex-col gap-[26px] sm:gap-8">
          <h1
            className="hero-rise text-[clamp(44px,6vw,72px)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
            style={{ "--d": "0.12s" } as CSSProperties}
          >
            Hello, I&apos;m Om.
          </h1>
          <p
            className="hero-rise text-[19.5px] sm:text-[21px] leading-[1.4] text-soft"
            style={{ "--d": "0.24s" } as CSSProperties}
          >
            {site.role}
          </p>
          <p
            className="hero-rise max-w-[612px] text-muted"
            style={{ "--d": "0.36s" } as CSSProperties}
          >
            {site.aiLine}
          </p>
          <ul
            className="hero-rise flex flex-wrap gap-x-[22px] gap-y-[10px] sm:gap-x-8 sm:gap-y-3"
            style={{ "--d": "0.48s" } as CSSProperties}
          >
            <li className="basis-full sm:basis-auto">
              <a
                href={`mailto:${site.email}`}
                className="focus-ring text-ink underline decoration-[#3f3f46] decoration-1 underline-offset-[5px] transition-colors hover:decoration-current"
              >
                {site.email}
              </a>
            </li>
            <li>
              <Link
                href={site.linkedin}
                className="focus-ring text-ink underline decoration-[#3f3f46] decoration-1 underline-offset-[5px] transition-colors hover:decoration-current"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </Link>
            </li>
            <li>
              <Link
                href={site.github}
                className="focus-ring text-ink underline decoration-[#3f3f46] decoration-1 underline-offset-[5px] transition-colors hover:decoration-current"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}