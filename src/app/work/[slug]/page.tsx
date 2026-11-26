import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/content/projects";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project not found — Om Raje" };
  }
  return {
    title: `${project.title} — Om Raje`,
    description: project.oneLiner,
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <>
      <Header />
      <main className="py-[var(--spacing-section)]">
        <article className="content-wrap flex max-w-4xl flex-col gap-12 lg:gap-16">
          <Reveal>
            <Link
              href="/#work"
              className="focus-ring inline-flex text-muted transition-colors hover:text-ink"
            >
              ← All work
            </Link>
          </Reveal>

          <Reveal className="flex flex-col gap-4">
            <h1 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight text-ink">
              {project.title}
            </h1>
            <p className="text-xl text-muted">{project.oneLiner}</p>
          </Reveal>

          <Reveal>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-bg">
              <Image
                src={project.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
                priority
              />
            </div>
          </Reveal>

          <Reveal>
            <div>
              <h2 className="mb-4 text-lg font-semibold text-ink">Problem</h2>
              <p className="text-muted">{project.problem}</p>
            </div>
          </Reveal>

          <Reveal className="grid gap-6 md:grid-cols-[auto_1fr] md:gap-10">
            {project.keyNumber ? (
              <p className="text-[clamp(3rem,10vw,5.5rem)] font-semibold leading-none tracking-tight text-ink">
                {project.keyNumber}
              </p>
            ) : null}
            <div>
              <h2 className="mb-4 text-lg font-semibold text-ink">Insight</h2>
              <p className="text-xl leading-relaxed text-ink">{project.insight}</p>
            </div>
          </Reveal>

          <Reveal>
            <div>
              <h2 className="mb-4 text-lg font-semibold text-ink">
                Key decision
              </h2>
              <p className="text-muted">{project.decision}</p>
            </div>
          </Reveal>

          {project.notes.length > 0 ? (
            <Reveal>
              <div>
                <h2 className="mb-8 text-lg font-semibold text-ink">Notes</h2>
                <ol className="flex flex-col gap-8 border-t border-line pt-8">
                  {project.notes.map((note) => (
                    <li
                      key={note.n}
                      className="grid gap-4 border-b border-line pb-8 last:border-b-0 last:pb-0 md:grid-cols-[auto_1fr]"
                    >
                      <span className="tabular-nums text-muted">{note.n}</span>
                      <div className="flex flex-col gap-2">
                        <h3 className="text-lg font-medium text-ink">
                          {note.title}
                        </h3>
                        <p className="text-muted">{note.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          ) : null}

          <Reveal>
            <Link
              href={project.liveUrl}
              className="focus-ring inline-flex items-center justify-center border border-ink px-6 py-3 text-ink transition-colors hover:bg-ink hover:text-bg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open live site ↗
            </Link>
          </Reveal>

          <Reveal className="flex flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:justify-between sm:gap-8">
            {prev ? (
              <Link
                href={`/work/${prev.slug}`}
                className="focus-ring text-muted transition-colors hover:text-ink"
              >
                ← Previous: {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/work/${next.slug}`}
                className="focus-ring text-right text-muted transition-colors hover:text-ink"
              >
                Next: {next.title} →
              </Link>
            ) : null}
          </Reveal>
        </article>
      </main>
    </>
  );
}