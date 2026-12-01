"use client";

import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

const INTRO_STORAGE_KEY = "omraje:intro";
const INTRO_TEXT = "Hello, I'm Om.";
const WORDS = INTRO_TEXT.split(/\s+/);

function hasSeenIntro(): boolean {
  try {
    return localStorage.getItem(INTRO_STORAGE_KEY) === "seen";
  } catch {
    return false;
  }
}

function markIntroSeen(): void {
  try {
    localStorage.setItem(INTRO_STORAGE_KEY, "seen");
  } catch {
    /* ignore */
  }
}

function lockPageScroll(): void {
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
}

function unlockPageScroll(): void {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
}

export default function Intro() {
  const [active, setActive] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<HTMLSpanElement[]>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const finishedRef = useRef(false);
  const { lenisRef } = useSmoothScroll();

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    timelineRef.current?.kill();
    timelineRef.current = null;
    markIntroSeen();
    unlockPageScroll();
    lenisRef.current?.start();
    setActive(false);
  }, [lenisRef]);

  const skip = useCallback(() => {
    const timeline = timelineRef.current;
    if (timeline) {
      timeline.progress(1, false);
    } else {
      finish();
    }
  }, [finish]);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || hasSeenIntro()) {
      document.documentElement.removeAttribute("data-intro");
      return;
    }
    setActive(true);
  }, []);

  useLayoutEffect(() => {
    if (!active) return;

    lockPageScroll();
    document.documentElement.removeAttribute("data-intro");
    lenisRef.current?.stop();

    const overlay = overlayRef.current;
    const words = wordRefs.current.filter(Boolean);
    if (!overlay || words.length === 0) {
      finish();
      return;
    }

    gsap.set(overlay, { yPercent: 0 });
    gsap.set(words, { y: 24, opacity: 0 });

    const timeline = gsap.timeline({
      onComplete: finish,
      defaults: { ease: "power2.out" },
    });

    timeline.to(words, {
      y: 0,
      opacity: 1,
      duration: 0.28,
      stagger: 0.1,
    });

    timeline.to({}, { duration: 0.3 });

    timeline.to(overlay, {
      yPercent: -100,
      duration: 0.6,
      ease: "power2.out",
    });

    timelineRef.current = timeline;

    return () => {
      timeline.kill();
      timelineRef.current = null;
      unlockPageScroll();
      lenisRef.current?.start();
    };
  }, [active, finish, lenisRef]);

  if (!active) {
    return null;
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key.length > 0) skip();
  };

  return (
    <div
      ref={overlayRef}
      role="presentation"
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center bg-dark will-change-transform"
      onClick={skip}
      onKeyDown={onKeyDown}
      onWheel={skip}
      onTouchStart={skip}
    >
      <p className="px-6 text-center text-[clamp(2.5rem,6vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-ink">
        {WORDS.map((word, index) => (
          <span
            key={`${word}-${index}`}
            ref={(el) => {
              if (el) wordRefs.current[index] = el;
            }}
            className="mr-[0.28em] inline-block last:mr-0"
          >
            {word}
          </span>
        ))}
      </p>
    </div>
  );
}