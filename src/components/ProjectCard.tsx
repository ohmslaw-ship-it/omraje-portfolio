import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import type { Project } from "@/content/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      id={project.slug}
      aria-labelledby={`${project.slug}-title`}
      className="scroll-mt-24 border-b border-line py-[var(--spacing-section)]"
    >
      <div className="content-wrap flex flex-col gap-12 lg:gap-16">
        <Reveal className="flex flex-col gap-4">
          <h2
            id={`${project.slug}-title`}
            className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-ink"
          >
            {project.title}
          </h2>
          <p className="max-w-2xl text-xl text-muted">{project.oneLiner}</p>
        </Reveal>

        <Reveal>
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-bg">
            <Image
              src={project.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>
        </Reveal>

        <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          {project.keyNumber ? (
            <p
              className="text-[clamp(3rem,10vw,5.5rem)] font-semibold leading-none tracking-tight text-ink"
              aria-hidden="true"
            >
              {project.keyNumber}
            </p>
          ) : null}
          <p className="text-xl leading-relaxed text-ink lg:col-start-2">
            {project.insight}
          </p>
        </Reveal>

        <Reveal className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="mb-4 text-lg font-semibold text-ink">Problem</h3>
            <p className="text-muted">{project.problem}</p>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold text-ink">Decision</h3>
            <p className="text-muted">{project.decision}</p>
          </div>
        </Reveal>

        {project.notes.length > 0 ? (
          <Reveal>
            <div>
              <h3 className="mb-8 text-lg font-semibold text-ink">Notes</h3>
              <ol className="flex flex-col gap-8 border-t border-line pt-8">
                {project.notes.map((note) => (
                  <li
                    key={note.n}
                    className="grid gap-4 border-b border-line pb-8 last:border-b-0 last:pb-0 md:grid-cols-[auto_1fr]"
                  >
                    <span className="tabular-nums text-muted">{note.n}</span>
                    <div className="flex flex-col gap-2">
                      <h4 className="text-lg font-medium text-ink">
                        {note.title}
                      </h4>
                      <p className="text-muted">{note.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        ) : null}

        <Reveal className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-6">
          <Link
            href={project.liveUrl}
            className="focus-ring inline-flex items-center justify-center border border-ink px-6 py-3 text-ink transition-colors hover:bg-ink hover:text-bg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open live site ↗
          </Link>
          <Link
            href={project.caseStudyUrl}
            className="focus-ring inline-flex items-center justify-center border border-line px-6 py-3 text-ink transition-colors hover:border-ink"
          >
            Read case study →
          </Link>
        </Reveal>
      </div>
    </article>
  );
}