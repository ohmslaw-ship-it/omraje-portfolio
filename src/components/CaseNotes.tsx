"use client";

import Image from "next/image";
import { useState } from "react";

type Note = { n: number; title: string; body: string; pos?: { x: number; y: number } };

export default function CaseNotes({ title, image, notes }: { title: string; image: string; notes: Note[] }) {
  const [active, setActive] = useState<number | null>(null);
  const [imgOk, setImgOk] = useState(true);
  const RED = "#E5372B";

  return (
    <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
      <div className="md:sticky md:top-24 md:self-start">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[#F2F2F4]">
          {imgOk ? (
            <Image
              src={image}
              alt={`${title} screenshot`}
              fill
              sizes="(max-width: 767px) 100vw, 700px"
              className="object-cover object-top"
              onError={() => setImgOk(false)}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-sm text-[var(--muted)]">
              {title}
            </div>
          )}
          {notes.map((note, i) => {
            const pos = note.pos ?? { x: 15 + i * 30, y: 30 + (i % 2) * 30 };
            const on = active === note.n;
            return (
              <button
                key={note.n}
                onMouseEnter={() => setActive(note.n)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(note.n)}
                onBlur={() => setActive(null)}
                aria-label={`Note ${note.n}: ${note.title}`}
                className="absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-sm font-semibold text-white transition-transform duration-300"
                style={{
                  left: `${pos.x}%`, top: `${pos.y}%`, background: RED,
                  transform: `translate(-50%, -50%) scale(${on ? 1.25 : 1})`,
                  boxShadow: on ? `0 0 0 6px rgba(229,55,43,0.18)` : "none",
                }}
              >
                {note.n}
              </button>
            );
          })}
        </div>
      </div>

      <ol className="space-y-2">
        {notes.map((note) => {
          const on = active === note.n;
          return (
            <li
              key={note.n}
              onMouseEnter={() => setActive(note.n)}
              onMouseLeave={() => setActive(null)}
              className="flex gap-5 rounded-2xl p-5 transition-colors duration-300"
              style={{ background: on ? "#F6F6F8" : "transparent" }}
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white" style={{ background: RED }}>
                {note.n}
              </span>
              <div>
                <h3 className="text-lg font-semibold">{note.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--muted)]">{note.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}