import Link from "next/link";
import { site } from "@/content/site";

export default function Hero() {
  return (
    <section className="border-b border-line py-[var(--spacing-section)]">
      <div className="content-wrap flex max-w-3xl flex-col gap-8">
        <h1 className="text-[clamp(2.5rem,6vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-ink">
          Hello, I&apos;m Om.
        </h1>
        <p className="text-xl leading-snug text-ink">{site.role}</p>
        <p className="max-w-2xl text-muted">{site.aiLine}</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          <li>
            <a
              href={`mailto:${site.email}`}
              className="focus-ring text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent"
            >
              {site.email}
            </a>
          </li>
          <li>
            <Link
              href={site.linkedin}
              className="focus-ring text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </Link>
          </li>
          <li>
            <Link
              href={site.github}
              className="focus-ring text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}