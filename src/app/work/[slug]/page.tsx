import { notFound } from "next/navigation";
import type { Metadata } from "next";
import BubbleButton from "@/components/BubbleButton";
import CaseNotes from "@/components/CaseNotes";
import Contact from "@/components/Contact";
import TransitionLink from "@/components/TransitionLink";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
type WorkPageProps = {
  params: Promise<{ slug: string }>;
};
export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project not found — Om Raje" };
  }
  return {
    title: `${project.title} — ${site.name}`,
    description: project.oneLiner,
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.oneLiner,
      url: `/work/${project.slug}`,
      images: "/opengraph-image",
    },
    twitter: {
      card: "summary_large_image",
      images: "/opengraph-image",
      title: `${project.title} — ${site.name}`,
      description: project.oneLiner,
    },
  };
}
export default async function CasePage({ params }: WorkPageProps) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const blocks = [
    { label: "Problem", body: p.problem },
    { label: "Insight", body: p.insight },
    { label: "Key decision", body: p.decision },
  ];
  return (
    <>
      <div className="sticky top-0 z-40 border-b border-hair bg-bg">
        <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between px-6 py-5">
          <TransitionLink
            href="/"
            label={site.name}
            className="focus-ring text-lg font-semibold text-ink"
          >
            {site.name}
          </TransitionLink>
          <TransitionLink
            href="/#work"
            label={site.name}
            className="focus-ring text-sm text-muted transition-colors hover:text-ink"
          >
            ← All work
          </TransitionLink>
        </div>
      </div>
      <main className="mx-auto w-full max-w-[1100px] px-6 pb-24 pt-14 md:pt-20">
        <header>
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
              {p.title}
            </h1>
            {p.label ? (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {p.label}
              </p>
            ) : null}
            <p className="mt-5 max-w-xl text-lg text-[var(--muted)]">
              {p.oneLiner}
            </p>
            <BubbleButton
              variant="solid"
              href={p.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8"
            >
              Live site ↗
            </BubbleButton>
          </div>
          <div className="md:text-right">
            <div className="text-6xl font-semibold leading-none md:text-8xl">
              {p.keyNumber}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] md:ml-auto md:max-w-xs">
              {p.headerLine ?? p.insight}
            </p>
          </div>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-hair pt-10 md:grid-cols-4 md:gap-x-10">
            <div>
              <dt className="text-sm text-muted">Role</dt>
              <dd className="mt-1.5 text-base leading-[1.5] text-ink">
                {p.role}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Timeline</dt>
              <dd className="mt-1.5 text-base leading-[1.5] text-ink">
                {p.timeline}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Tools</dt>
              <dd className="mt-1.5 text-base leading-[1.5] text-ink">
                {p.tools.join(", ")}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Type</dt>
              <dd className="mt-1.5 text-base leading-[1.5] text-ink">
                {p.kind}
              </dd>
            </div>
          </dl>
        </header>
        {/* Pinned stacking cards */}
        <section className="mt-28">
          {blocks.map((b, n) => (
            <div
              key={b.label}
              className="sticky mb-8"
              style={{ top: `${96 + n * 20}px` }}
            >
              <div className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-8 shadow-[0_-18px_40px_-14px_rgba(0,0,0,0.9)] md:p-14">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[var(--muted)]">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm text-[var(--muted)]">{b.label}</span>
                </div>
                <p className="mt-6 max-w-2xl text-2xl leading-snug tracking-tight md:text-3xl">
                  {b.body}
                </p>
              </div>
            </div>
          ))}
        </section>
        <section className="mt-32">
          <h2 className="mb-10 text-3xl font-semibold tracking-tight">
            What to look at
          </h2>
          <CaseNotes title={p.title} image={p.image} notes={p.notes} />
        </section>
        <section className="mt-32">
          <h2 className="mb-10 text-3xl font-semibold tracking-tight">
            What&apos;s next
          </h2>
          <ul className="max-w-2xl space-y-5">
            {p.whatsNext.map((line) => (
              <li
                key={line}
                className="text-lg leading-relaxed text-[var(--muted)]"
              >
                {line}
              </li>
            ))}
          </ul>
        </section>
        <nav className="mt-32 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-10">
          <TransitionLink
            href={`/work/${prev.slug}`}
            label={prev.title}
            className="group"
          >
            <span className="text-sm text-[var(--muted)]">← Previous</span>
            <div className="mt-2 text-2xl font-semibold group-hover:underline underline-offset-4">
              {prev.title}
            </div>
          </TransitionLink>
          <TransitionLink
            href={`/work/${next.slug}`}
            label={next.title}
            className="group text-right"
          >
            <span className="text-sm text-[var(--muted)]">Next →</span>
            <div className="mt-2 text-2xl font-semibold group-hover:underline underline-offset-4">
              {next.title}
            </div>
          </TransitionLink>
        </nav>
      </main>
      <div className="border-t border-hair">
        <Contact />
      </div>
    </>
  );
}