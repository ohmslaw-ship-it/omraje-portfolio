export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-line py-[var(--spacing-section)]"
    >
      <div className="content-wrap max-w-3xl">
        <h2
          id="about-heading"
          className="mb-8 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold text-ink"
        >
          About
        </h2>
        <p className="text-muted">TODO — short line about background and focus.</p>
        <p className="mt-6 text-muted">
          TODO — short line about what you are looking for next.
        </p>
      </div>
    </section>
  );
}