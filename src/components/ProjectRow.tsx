"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import ViewCursor from "@/components/ViewCursor";
import TransitionLink from "@/components/TransitionLink";
import { projects } from "@/content/projects";

const rowEase = "duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)]";

function ProjectRowShot({
  title,
  image,
  className = "",
}: {
  title: string;
  image: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-card transition-[border-color,transform] ${rowEase} md:[@media(hover:hover)_and_(pointer:fine)]:group-hover:border-[#3f3f46] md:[@media(hover:hover)_and_(pointer:fine)]:group-focus-visible:border-[#3f3f46] ${className}`}
    >
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-muted">
          {title}
        </div>
      ) : (
        <Image
          src={image}
          alt={`Screenshot of ${title}`}
          fill
          sizes="(max-width: 767px) 100vw, 360px"
          className={`object-cover object-top transition-transform ${rowEase} md:[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03] md:[@media(hover:hover)_and_(pointer:fine)]:group-focus-visible:scale-[1.03]`}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function kindYear(p: { kind?: string; year?: string }) {
  const parts = [p.kind, p.year].filter(Boolean);
  return parts.join(" · ");
}

export default function ProjectRow() {
  const rowsRef = useRef<HTMLUListElement>(null);

  return (
    <section id="work" className="pt-12 pb-24 md:pt-16 md:pb-32">
      <div className="mx-auto w-full max-w-[1100px] px-6">
        <Reveal
          style={
            { "--reveal-y": "16px", "--reveal-dur": "0.6s" } as CSSProperties
          }
        >
          <div className="mb-10 flex items-baseline gap-3">
            <h2 className="text-[1.95rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink md:text-[2.25rem]">
              Selected work
            </h2>
            <span className="text-sm text-muted">
              {projects.length} projects
            </span>
          </div>
          <ul
            ref={rowsRef}
            className="md:[&:has(li:hover)>li:not(:hover)]:opacity-40 md:[&:has(li:focus-within)>li:not(:focus-within)]:opacity-40"
          >
            {projects.map((p, i) => {
              const index = String(i + 1).padStart(2, "0");
              return (
                <li
                  key={p.slug}
                  className="border-t border-line transition-opacity duration-500 last:border-b"
                >
                  <TransitionLink
                    href={`/work/${p.slug}`}
                    label={p.title}
                    className="group focus-ring block py-8 md:py-9"
                    aria-label={`${p.title} case study`}
                  >
                    <div className="flex justify-between text-sm text-muted md:hidden">
                      <span className="tabular-nums">{index}</span>
                      <span>{kindYear(p)}</span>
                    </div>

                    <div className="mt-4 md:mt-0 md:grid md:grid-cols-[48px_minmax(0,1fr)_170px_360px] md:items-center md:gap-8">
                      <span className="hidden self-start pt-3 text-sm tabular-nums text-muted md:block">
                        {index}
                      </span>

                      <div className="md:min-w-0">
                        <h3
                          className={`text-[2rem] font-semibold leading-[1.05] tracking-[-0.035em] text-ink transition-transform ${rowEase} md:text-[clamp(2rem,3.6vw,3rem)] md:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-2 md:[@media(hover:hover)_and_(pointer:fine)]:group-focus-visible:translate-x-2`}
                        >
                          {p.title}
                        </h3>
                        <p className="mt-3 max-w-[38ch] text-base leading-normal text-muted">
                          {p.oneLiner}
                        </p>
                      </div>

                      <div className="hidden text-sm leading-relaxed text-muted md:block">
                        {p.kind ? <div>{p.kind}</div> : null}
                        {p.year ? <div>{p.year}</div> : null}
                      </div>

                      <ProjectRowShot
                        title={p.title}
                        image={p.image}
                        className="mt-6 md:mt-0"
                      />
                    </div>
                  </TransitionLink>
                </li>
              );
            })}
          </ul>
          <ViewCursor targetRef={rowsRef} />
        </Reveal>
      </div>
    </section>
  );
}