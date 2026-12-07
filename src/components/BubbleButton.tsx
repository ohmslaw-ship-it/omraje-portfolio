"use client";

import gsap from "gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  type ComponentPropsWithoutRef,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

type BubbleButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "outline" | "solid";
  className?: string;
} & Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "children" | "className"
>;

export default function BubbleButton({
  href,
  children,
  variant = "outline",
  className,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...rest
}: BubbleButtonProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [fineHover, setFineHover] = useState(false);
  const [dataHover, setDataHover] = useState(false);

  useLayoutEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setFineHover(mq.matches);
    const onChange = () => setFineHover(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const canAnimate = fineHover && !reducedMotion;

  function measure() {
    const a = anchorRef.current;
    const fill = fillRef.current;
    if (!a || !fill) return null;
    return { btnH: a.offsetHeight, fillH: fill.offsetHeight };
  }

  function handlePointerEnter(e: React.PointerEvent<HTMLAnchorElement>) {
    setDataHover(true);
    if (canAnimate) {
      const fill = fillRef.current;
      const m = measure();
      if (fill && m) {
        gsap.killTweensOf(fill);
        gsap.set(fill, { y: 0 });
        gsap.to(fill, {
          y: -(m.fillH / 2 + m.btnH / 2),
          duration: 0.5,
          ease: "power3.out",
        });
      }
    }
    onPointerEnter?.(e);
  }

  function handlePointerLeave(e: React.PointerEvent<HTMLAnchorElement>) {
    setDataHover(false);
    if (canAnimate) {
      const fill = fillRef.current;
      const m = measure();
      if (fill && m) {
        gsap.killTweensOf(fill);
        gsap.to(fill, {
          y: -(m.fillH + m.btnH),
          duration: 0.45,
          ease: "power3.in",
          onComplete: () => {
            gsap.set(fill, { y: 0 });
          },
        });
      }
    }
    onPointerLeave?.(e);
  }

  function handleFocus(e: React.FocusEvent<HTMLAnchorElement>) {
    setDataHover(true);
    onFocus?.(e);
  }

  function handleBlur(e: React.FocusEvent<HTMLAnchorElement>) {
    setDataHover(false);
    onBlur?.(e);
  }

  const classes = className ? `bb ${className}` : "bb";

  return (
    <a
      ref={anchorRef}
      href={href}
      className={classes}
      data-variant={variant}
      data-hover={dataHover ? "" : undefined}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      {...rest}
    >
      <span ref={fillRef} className="bb-fill" aria-hidden="true" />
      <span className="bb-label">{children}</span>
    </a>
  );
}