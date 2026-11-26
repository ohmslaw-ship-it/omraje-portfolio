"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Reveal from "@/components/Reveal";
import { projects, type Project } from "@/content/projects";

const DRAG_THRESHOLD = 6;

function ProjectRowCard({ project }: { project: Project }) {
  return (
    <li
      data-project-card
      className="group/card w-[85vw] shrink-0 snap-start md:w-[520px]"
    >
      <article className="project-card relative flex h-full flex-col gap-5 rounded-2xl border border-transparent p-1 pb-2 transition-[border-color,box-shadow,transform] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.34,1.56,0.64,1)] supports-[hover:hover]:hover:-translate-y-1 supports-[hover:hover]:hover:border-line supports-[hover:hover]:hover:shadow-[0_12px_40px_rgba(11,11,13,0.08)]">
        <Link
          href={`/work/${project.slug}`}
          className="focus-ring absolute inset-0 z-[1] rounded-2xl"
          aria-label={`View case study: ${project.title}`}
        />
        <div className="relative z-[2] pointer-events-none flex flex-col gap-5">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-bg">
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(max-width: 767px) 85vw, 520px"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.34,1.56,0.64,1)] supports-[hover:hover]:group-hover/card:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col gap-3 px-1">
            <h3 className="text-2xl font-semibold leading-tight text-ink">
              {project.title}
            </h3>
            <p className="text-muted">{project.oneLiner}</p>
            <div className="flex items-baseline gap-4 pt-1">
              {project.keyNumber ? (
                <p className="shrink-0 text-4xl font-semibold leading-none tracking-tight text-ink">
                  {project.keyNumber}
                </p>
              ) : null}
              <p className="line-clamp-1 text-ink">{project.insight}</p>
            </div>
            <div className="pointer-events-auto flex flex-wrap items-center gap-6 pt-2">
              <Link
                href={`/work/${project.slug}`}
                className="focus-ring text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent"
              >
                Case study →
              </Link>
              <Link
                href={project.liveUrl}
                className="focus-ring text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent"
                target="_blank"
                rel="noopener noreferrer"
              >
                Live site ↗
              </Link>
            </div>
          </div>
        </div>
      </article>
    </li>
  );
}

export default function ProjectRow() {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const dragState = useRef({
    active: false,
    dragged: false,
    startX: 0,
    startScrollLeft: 0,
    pointerId: -1,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(projects.length > 1);

  const updateScrollState = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const cards = scroller.querySelectorAll<HTMLElement>("[data-project-card]");
    if (cards.length === 0) return;

    let closest = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - scroller.scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closest = index;
      }
    });

    setActiveIndex(closest);
    setCanScrollPrev(scroller.scrollLeft > 2);
    setCanScrollNext(
      scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 2,
    );
  }, []);

  const scrollToIndex = useCallback((index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelectorAll<HTMLElement>(
      "[data-project-card]",
    )[index];
    card?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    updateScrollState();

    const onScroll = () => updateScrollState();
    const onResize = () => updateScrollState();

    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [updateScrollState]);

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.button !== 0) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;

    dragState.current = {
      active: true,
      dragged: false,
      startX: event.clientX,
      startScrollLeft: scroller.scrollLeft,
      pointerId: event.pointerId,
    };
    scroller.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const scroller = scrollerRef.current;
    const drag = dragState.current;
    if (!scroller || !drag.active) return;

    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > DRAG_THRESHOLD) {
      drag.dragged = true;
    }
  if (drag.dragged) {
      scroller.scrollLeft = drag.startScrollLeft - delta;
    }
  };

  const endDrag = (event: PointerEvent<HTMLUListElement>) => {
    const scroller = scrollerRef.current;
    const drag = dragState.current;
    if (!scroller || !drag.active) return;

    drag.active = false;
    if (scroller.hasPointerCapture(event.pointerId)) {
      scroller.releasePointerCapture(event.pointerId);
    }
  };

  const onClickCapture = (event: React.MouseEvent<HTMLUListElement>) => {
    if (dragState.current.dragged) {
      event.preventDefault();
      event.stopPropagation();
      dragState.current.dragged = false;
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToIndex(Math.max(0, activeIndex - 1));
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToIndex(Math.min(projects.length - 1, activeIndex + 1));
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="border-b border-line py-[var(--spacing-section)]"
    >
      <div className="content-wrap">
        <Reveal className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4">
            <h2
              id="selected-work-heading"
              className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold text-ink"
            >
              Selected work
            </h2>
            <p className="text-muted">
              {projects.length} {projects.length === 1 ? "project" : "projects"}
            </p>
          </div>
          <div
            className="hidden items-center gap-2 md:flex"
            aria-label="Scroll projects"
          >
            <button
              type="button"
              className="focus-ring inline-flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors enabled:hover:border-ink disabled:cursor-not-allowed disabled:text-muted"
              aria-label="Show previous project"
              disabled={!canScrollPrev}
              onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              className="focus-ring inline-flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors enabled:hover:border-ink disabled:cursor-not-allowed disabled:text-muted"
              aria-label="Show next project"
              disabled={!canScrollNext}
              onClick={() =>
                scrollToIndex(Math.min(projects.length - 1, activeIndex + 1))
              }
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </Reveal>

        <ul
          ref={scrollerRef}
          role="list"
          tabIndex={0}
          aria-label="Project cards"
          className="scrollbar-hide flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain py-1 active:cursor-grabbing motion-safe:scroll-smooth"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={onClickCapture}
          onKeyDown={onKeyDown}
        >
          {projects.map((project) => (
            <ProjectRowCard key={project.slug} project={project} />
          ))}
        </ul>

        <p
          className="mt-6 text-center text-muted md:hidden"
          aria-live="polite"
          aria-atomic="true"
        >
          {activeIndex + 1} / {projects.length}
        </p>
      </div>
    </section>
  );
}