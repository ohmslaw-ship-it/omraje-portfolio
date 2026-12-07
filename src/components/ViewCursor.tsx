"use client";

import gsap from "gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

type ViewCursorProps = {
  targetRef: RefObject<HTMLElement | null>;
};

export default function ViewCursor({ targetRef }: ViewCursorProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [fineHover, setFineHover] = useState(false);
  const [mounted, setMounted] = useState(false);
  const elRef = useRef<HTMLDivElement>(null);
  const quickToX = useRef<gsap.QuickToFunc | null>(null);
  const quickToY = useRef<gsap.QuickToFunc | null>(null);
  const hasEntered = useRef(false);

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setFineHover(mq.matches);
    const onChange = () => setFineHover(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const active = fineHover && !reducedMotion && mounted;

  useEffect(() => {
    if (!active) return;
    const target = targetRef.current;
    const el = elRef.current;
    if (!target || !el) return;

    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
    quickToX.current = gsap.quickTo(el, "x", {
      duration: 0.35,
      ease: "power3.out",
    });
    quickToY.current = gsap.quickTo(el, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    const onPointerMove = (e: PointerEvent) => {
      quickToX.current?.(e.clientX);
      quickToY.current?.(e.clientY);
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (!hasEntered.current) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        hasEntered.current = true;
      }
      gsap.to(el, { scale: 1, duration: 0.4, ease: "power3.out" });
    };

    const onPointerLeave = () => {
      hasEntered.current = false;
      gsap.to(el, { scale: 0, duration: 0.3, ease: "power3.in" });
    };

    const onPointerDown = () => {
      gsap.to(el, { scale: 0, duration: 0.2 });
    };

    window.addEventListener("pointermove", onPointerMove);
    target.addEventListener("pointerenter", onPointerEnter);
    target.addEventListener("pointerleave", onPointerLeave);
    target.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      target.removeEventListener("pointerenter", onPointerEnter);
      target.removeEventListener("pointerleave", onPointerLeave);
      target.removeEventListener("pointerdown", onPointerDown);
      gsap.killTweensOf(el);
      quickToX.current = null;
      quickToY.current = null;
    };
  }, [active, targetRef]);

  if (!active) return null;

  return createPortal(
    <div className="vc" ref={elRef} aria-hidden="true">
      <span>View</span>
    </div>,
    document.body,
  );
}