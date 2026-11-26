import Link from "next/link";
import Reveal from "@/components/Reveal";
import { projects } from "@/content/projects";

export default function ProjectIndex() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-line py-[var(--spacing-section)]"
    >
      <div className="content-wrap">
        <h2 id="work-heading" className="sr-only">
          Selected work
        </h2>
        <Reveal
          as="ol"
          stagger={0.1}
          className="flex flex-col divide-y divide-line border-y border-line"
        >
          {projects.map((project, index) => (
            <li key={project.slug}>
              <Link
                href={`#${project.slug}`}
                className="focus-ring group flex flex-col gap-2 py-8 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-10 md:py-10"
              >
                <span className="tabular-nums text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 text-2xl font-semibold text-ink group-hover:text-accent sm:text-3xl">
                  {project.title}
                </span>
                <span className="max-w-md text-muted sm:text-right">
                  {project.oneLiner}
                </span>
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}