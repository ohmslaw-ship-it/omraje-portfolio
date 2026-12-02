"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import { projects } from "@/content/projects";
const linkClass =
  "focus-ring text-ink underline decoration-[#3f3f46] decoration-1 underline-offset-[5px] transition-colors hover:decoration-current";
function ProjectRowShot({ title, image }: { title: string; image: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-line bg-card transition-[border-color] duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:border-[#3f3f46]">
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-muted">
          {title}
        </div>
      ) : (
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 767px) 85vw, 460px"
          className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.03]"
          onError={() => setFailed(true)}
          draggable={false}
        />
      )}
    </div>
  );
}
export default function ProjectRow() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);
  const drag = useRef({ down: false, moved: false, x: 0, left: 0 });
  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 4);
  };
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = trackRef.current!;
    drag.current = {
      down: true,
      moved: false,
      x: e.clientX,
      left: el.scrollLeft,
    };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 6) {
      d.moved = true;
      const el = trackRef.current!;
      el.style.scrollSnapType = "none";
      el.style.cursor = "grabbing";
      el.scrollLeft = d.left - dx;
    }
  };
  const endDrag = () => {
    const el = trackRef.current;
    drag.current.down = false;
    if (el) {
      el.style.cursor = "";
      el.style.scrollSnapType = "";
    }
  };
  // Keyboard only: a mouse click also focuses the card link, but must not scroll the row.
  const onCardFocus = (e: React.FocusEvent<HTMLElement>) => {
    if (
      !(e.target instanceof HTMLElement) ||
      !e.target.matches(":focus-visible")
    )
      return;
    const row = trackRef.current;
    if (!row) return;
    const card = e.currentTarget.getBoundingClientRect();
    const track = row.getBoundingClientRect();
    if (card.left >= track.left && card.right <= track.right) return;
    const offset = card.left - track.left;
    row.scrollTo({ left: row.scrollLeft + offset - 24, behavior: "smooth" });
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };
  // 24px left fade only covers the bleed gutter; 48px right fade disappears at the end of the row.
  const mask = `linear-gradient(to right, transparent 0, #000 24px, #000 calc(100% - ${atEnd ? "0px" : "48px"}), ${atEnd ? "#000" : "transparent"} 100%)`;
  return (
    <section id="work" className="py-24 md:py-32">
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
          <div
            ref={trackRef}
            onScroll={update}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onClickCapture={onClickCapture}
            aria-label="Selected projects"
            className="no-scrollbar -mt-1.5 -ml-6 flex cursor-grab snap-x snap-mandatory scroll-pl-6 gap-6 overflow-x-auto overflow-y-hidden pt-1.5 pb-1 pl-6 select-none"
            style={{ WebkitMaskImage: mask, maskImage: mask }}
          >
            {projects.map((p) => (
              <article
                key={p.slug}
                onFocus={onCardFocus}
                className="w-[85%] min-w-0 shrink-0 snap-start md:w-[calc((100%-48px)/2.2)]"
              >
                <Link
                  href={`/work/${p.slug}`}
                  className="group focus-ring block rounded-2xl"
                  draggable={false}
                >
                  <ProjectRowShot title={p.title} image={p.image} />
                  <h3 className="mt-5 text-xl font-semibold leading-[1.3] tracking-[-0.015em] text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm leading-normal text-muted">
                    {p.oneLiner}
                  </p>
                  <div className="mt-4 flex items-start gap-3.5">
                    <span className="shrink-0 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-ink tabular-nums">
                      {p.keyNumber}
                    </span>
                    <p className="line-clamp-2 pt-[3px] text-sm leading-normal text-muted">
                      {p.insight}
                    </p>
                  </div>
                </Link>
                <div className="mt-4 flex gap-6 text-sm">
                  <Link
                    href={`/work/${p.slug}`}
                    className={linkClass}
                    draggable={false}
                  >
                    Case study →
                  </Link>
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                    draggable={false}
                  >
                    Live site ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}