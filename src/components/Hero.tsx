import type { CSSProperties } from "react";
import BubbleButton from "@/components/BubbleButton";
import HeroLight from "@/components/HeroLight";
import { site } from "@/content/site";
export default function Hero() {
  return (
    <>
      <HeroLight />
      <section id="hero" className="relative">
        <div className="mx-auto w-full max-w-[1100px] px-6 pt-16 pb-12 sm:pt-28 sm:pb-[72px]">
          <div id="hero-copy" className="flex max-w-[714px] flex-col gap-[26px] sm:gap-8">
            <h1
              id="hero-heading"
              className="hero-rise text-[clamp(44px,6vw,72px)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink"
              style={{ "--d": "0.12s" } as CSSProperties}
            >
              {site.name}
            </h1>
            <p
              className="hero-rise text-[19.5px] sm:text-[21px] leading-[1.4] text-soft"
              style={{ "--d": "0.24s" } as CSSProperties}
            >
              {site.role}
            </p>
            <ul
              className="hero-rise flex flex-wrap gap-3"
              style={{ "--d": "0.36s" } as CSSProperties}
            >
              <li className="basis-full sm:basis-auto">
                <BubbleButton href={`mailto:${site.email}`}>
                  {site.email}
                </BubbleButton>
              </li>
              <li>
                <BubbleButton
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </BubbleButton>
              </li>
              <li>
                <BubbleButton
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </BubbleButton>
              </li>
              <li>
                <BubbleButton
                  href={site.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Résumé
                </BubbleButton>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}