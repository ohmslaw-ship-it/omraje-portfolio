import Reveal from "@/components/Reveal";
import { aboutParagraph } from "@/content/site";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-hair py-20 sm:py-28"
    >
      <div className="content-wrap grid grid-cols-1 items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
        <Reveal>
          <h2
            id="about-heading"
            className="text-[1.95rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink md:text-[2.25rem]"
          >
            About
          </h2>
        </Reveal>
        <Reveal>
          <p className="max-w-[680px] text-[18.4px] leading-[1.6] tracking-[-0.005em] text-soft md:text-[20.4px]">
            {aboutParagraph}
          </p>
        </Reveal>
      </div>
    </section>
  );
}