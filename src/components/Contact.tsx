import Reveal from "@/components/Reveal";
import { site } from "@/content/site";

const linkClass =
  "focus-ring text-ink underline decoration-[#3f3f46] decoration-1 underline-offset-[5px] transition-colors hover:decoration-current";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-20 text-ink sm:pt-28"
    >
      <div className="content-wrap">
        <Reveal>
          <h2
            id="contact-heading"
            className="text-[1.95rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink md:text-[2.25rem]"
          >
            Get in touch
          </h2>
          <a
            href={`mailto:${site.email}`}
            className="focus-ring mt-[22px] inline-block max-w-full break-words text-[28px] font-medium leading-[1.15] tracking-[-0.025em] text-ink underline decoration-[#3f3f46] decoration-1 underline-offset-[10px] transition-colors hover:decoration-current sm:text-[clamp(28px,4.2vw,53px)]"
          >
            {site.email}
          </a>
          <ul className="mt-[26px] flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                GitHub
              </a>
            </li>
          </ul>
        </Reveal>

        <div className="mt-[88px] flex items-center justify-between border-t border-hair pt-[22px] pb-[30px] text-sm text-dim sm:mt-[120px]">
          <span>© 2026 {site.name}</span>
          <a
            href="#"
            className="focus-ring text-muted transition-colors hover:text-ink"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}