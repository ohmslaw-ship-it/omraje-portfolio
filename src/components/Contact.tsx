import { site } from "@/content/site";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-dark py-[var(--spacing-section)] text-bg"
    >
      <div className="content-wrap">
        <h2 id="contact-heading" className="sr-only">
          Contact
        </h2>
        <p className="mb-6 text-muted">Get in touch</p>
        <a
          href={`mailto:${site.email}`}
          className="focus-ring inline-block text-[clamp(1.75rem,5vw,3.5rem)] font-semibold leading-tight text-bg underline decoration-line/40 underline-offset-8 transition-opacity hover:opacity-90"
        >
          {site.email}
        </a>
      </div>
    </section>
  );
}