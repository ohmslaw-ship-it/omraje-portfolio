import Reveal from "@/components/Reveal";
import { aboutParagraph } from "@/content/site";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-line py-[var(--spacing-section)]"
    >
      <div className="content-wrap max-w-3xl">
        <Reveal>
          <h2
            id="about-heading"
            className="mb-8 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold text-ink"
          >
            About
          </h2>
        </Reveal>
        <Reveal>
          <p className="max-w-[640px] text-xl leading-snug text-muted">
            {aboutParagraph}
          </p>
        </Reveal>
      </div>
    </section>
  );
}