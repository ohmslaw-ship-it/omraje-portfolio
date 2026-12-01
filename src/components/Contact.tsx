import Reveal from "@/components/Reveal";
import { site } from "@/content/site";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-bg py-[var(--spacing-section)] text-ink"
    >
      <div className="content-wrap">
        <h2 id="contact-heading" className="sr-only">
          Contact
        </h2>
        <Reveal className="flex flex-col gap-6">
          <p className="text-muted">Get in touch</p>
          <a
            href={`mailto:${site.email}`}
            className="focus-ring inline-block max-w-full text-[clamp(1.75rem,5vw,3.5rem)] font-semibold leading-tight text-ink underline decoration-[#3f3f46] decoration-1 underline-offset-4 transition-opacity hover:opacity-90 hover:decoration-current"
          >
            {site.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}