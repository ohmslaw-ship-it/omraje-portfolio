import Reveal from "@/components/Reveal";
import { aboutFacts, aboutParagraphs } from "@/content/site";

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
          <div className="space-y-6">
            {aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="max-w-[680px] text-[18.4px] leading-[1.6] tracking-[-0.005em] text-soft md:text-[20.4px]"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <dl className="mt-14 grid max-w-[680px] grid-cols-1 gap-x-10 gap-y-7 border-t border-hair pt-10 sm:grid-cols-2">
            {aboutFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1.5 text-base leading-[1.5] text-ink">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}