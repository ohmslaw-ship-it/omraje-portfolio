"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Reveal from "@/components/Reveal";
import { projects, type Project } from "@/content/projects";

const DRAG_THRESHOLD = 6;
const EDGE_FADE = 48;

function buildRowMask(atStart: boolean, atEnd: boolean): string {
  const left =
    atStart ?
      "black 0"
    : `transparent 0, black ${EDGE_FADE}px`;
  const right =
    atEnd ?
      "black 100%"
    : `black calc(100% - ${EDGE_FADE}px), transparent 100%`;
  return `linear-gradient(to right, ${left}, ${right})`;
}

function ProjectRowImage({ project }: { project: Project }) {
  const [showImage, setShowImage] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const probe = new window.Image();
    probe.onload = () => {
      if (!cancelled) setShowImage(true);
    };
    probe.onerror = () => {
      if (!cancelled) setShowImage(false);
    };
    probe.src = project.image;
    return () => {
      cancelled = true;
    };
  }, [project.image]);

  if (!showImage) {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center rounded-2xl border border-line bg-[#F2F2F4]">
        <span className="px-6 text-center text-muted">{project.title}</span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-bg">
      <Image
        src={project.image}
        alt=""
        fill
        sizes="(max-width: 767px) 85%, 42vw"
        className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.34,1.56,0.64,1)] supports-[hover:hover]:group-hover/card:scale-[1.03]"
      />
    </div>
  );
}

function ProjectRowCard({ project }: { project: Project }) {
  return (
    <li data-project-card className="project-row-card group/card">
      <article className="project-card relative flex h-full flex-col gap-5 rounded-2xl border border-transparent p-1 pb-2 transition-[border-color,box-shadow,transform] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.34,1.56,0.64,1)] supports-[hover:hover]:hover:-translate-y-1 supports-[hover:hover]:hover:border-line supports-[hover:hover]:hover:shadow-[0_12px_40px_rgba(11,11,13,0.08)]">
        <Link
          href={`/work/${project.slug}`}
          className="focus-ring absolute inset-0 z-[1] rounded-2xl"
          aria-label={`View case study: ${project.title}`}
        />
        <div className="relative z-[2] pointer-events-none flex flex-col gap-5">
          <ProjectRowImage project={project} />
          <div className="flex flex-col gap-3 px-1">
            <h3 className="text-2xl font-semibold leading-tight text-ink">
              {project.title}
            </h3>
            <p className="text-muted">{project.oneLiner}</p>
            <div className="flex items-start gap-4 pt-1">
              {project.keyNumber ? (
                <p className="shrink-0 text-4xl font-semibold leading-none tracking-tight text-ink">
                  {project.keyNumber}
                </p>
              ) : null}
              <p className="line-clamp-2 min-w-0 flex-1 text-ink">
                {project.insight}
              </p>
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
  const momentumFrame = useRef<number | null>(null);
  const dragState = useRef({
    active: false,
    dragged: false,
    startX: 0,
    startScrollLeft: 0,
    pointerId: -1,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const maskImage = useMemo(
    () => buildRowMask(atStart, atEnd),
    [atStart, atEnd],
  );

  const stopMomentum = useCallback(() => {
    if (momentumFrame.current != null) {
      cancelAnimationFrame(momentumFrame.current);
      momentumFrame.current = null;
    }
  }, []);

  const snapToNearestCard = useCallback(() => {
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

    const isLast = closest === cards.length - 1;
    cards[closest]?.scrollIntoView({
      behavior: "smooth",
      inline: isLast ? "end" : "start",
      block: "nearest",
    });
  }, []);

  const runMomentum = useCallback(
    (initialVelocity: number) => {
      stopMomentum();
      let velocity = initialVelocity;

      const step = () => {
        const scroller = scrollerRef.current;
        if (!scroller) return;

        if (Math.abs(velocity) < 0.4) {
          momentumFrame.current = null;
          snapToNearestCard();
          return;
        }

        const maxScroll = scroller.scrollWidth - scroller.clientWidth;
        const next = scroller.scrollLeft - velocity;
        scroller.scrollLeft = Math.max(0, Math.min(next, maxScroll));

        if (scroller.scrollLeft <= 0 || scroller.scrollLeft >= maxScroll) {
          momentumFrame.current = null;
          snapToNearestCard();
          return;
        }

        velocity *= 0.92;
        momentumFrame.current = requestAnimationFrame(step);
      };

      momentumFrame.current = requestAnimationFrame(step);
    },
    [snapToNearestCard, stopMomentum],
  );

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
    setAtStart(scroller.scrollLeft <= 1);
    setAtEnd(
      scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 2,
    );
  }, []);

  const scrollToIndex = useCallback((index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelectorAll<HTMLElement>(
      "[data-project-card]",
    )[index];
    const cards = scroller.querySelectorAll<HTMLElement>("[data-project-card]");
    const isLast = index === cards.length - 1;
    card?.scrollIntoView({
      behavior: "smooth",
      inline: isLast ? "end" : "start",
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
      stopMomentum();
    };
  }, [updateScrollState, stopMomentum]);

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.button !== 0) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;

    stopMomentum();

    const now = performance.now();
    dragState.current = {
      active: true,
      dragged: false,
      startX: event.clientX,
      startScrollLeft: scroller.scrollLeft,
      pointerId: event.pointerId,
      lastX: event.clientX,
      lastTime: now,
      velocity: 0,
    };
    scroller.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const scroller = scrollerRef.current;
    const drag = dragState.current;
    if (!scroller || !drag.active) return;

    const now = performance.now();
    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > DRAG_THRESHOLD) {
      drag.dragged = true;
    }

    if (drag.dragged) {
      scroller.scrollLeft = drag.startScrollLeft - delta;
    }

    const dt = now - drag.lastTime;
    if (dt > 0) {
      drag.velocity = (event.clientX - drag.lastX) / dt;
    }
    drag.lastX = event.clientX;
    drag.lastTime = now;
  };

  const endDrag = (event: PointerEvent<HTMLUListElement>) => {
    const scroller = scrollerRef.current;
    const drag = dragState.current;
    if (!scroller || !drag.active) return;

    drag.active = false;
    if (scroller.hasPointerCapture(event.pointerId)) {
      scroller.releasePointerCapture(event.pointerId);
    }

    if (!drag.dragged) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || Math.abs(drag.velocity) < 0.05) {
      snapToNearestCard();
      return;
    }

    runMomentum(drag.velocity * 16);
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
      className="overflow-x-clip border-b border-line py-[var(--spacing-section)]"
    >
      <div className="content-wrap">
        <Reveal className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-4 md:mb-12">
          <h2
            id="selected-work-heading"
            className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold text-ink"
          >
            Selected work
          </h2>
          <p className="text-muted">
            {projects.length} {projects.length === 1 ? "project" : "projects"}
          </p>
        </Reveal>

        <div
          className="max-w-full overflow-x-clip"
          style={{
            WebkitMaskImage: maskImage,
            maskImage,
          }}
        >
          <ul
            ref={scrollerRef}
            role="list"
            tabIndex={0}
            aria-label="Project cards"
            className="no-scrollbar project-row-track flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain py-1 active:cursor-grabbing"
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
        </div>
      </div>
    </section>
  );
}