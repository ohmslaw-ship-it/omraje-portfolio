import Reveal from "@/components/Reveal";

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
        <Reveal className="flex flex-col gap-6">
          <p className="text-muted">
            TODO — short line about background and focus.
          </p>
          <p className="text-muted">
            TODO — short line about what you are looking for next.
          </p>
        </Reveal>
      </div>
    </section>
  );
}