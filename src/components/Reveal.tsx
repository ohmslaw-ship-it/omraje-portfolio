"use client";

import {
  useLayoutEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type RevealProps<T extends ElementType = "div"> = {
  as?: T;
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export default function Reveal<T extends ElementType = "div">({
  as,
  children,
  className,
  stagger,
  delay = 0,
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const root = ref.current;
    if (reducedMotion || !root) return;

    const ctx = gsap.context(() => {
      const targets =
        stagger != null && stagger > 0 ? Array.from(root.children) : root;

      if (Array.isArray(targets) && targets.length === 0) return;

      gsap.from(targets, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
        delay,
        stagger: stagger ?? 0,
        immediateRender: false,
        scrollTrigger: {
          trigger: root,
          start: "top 88%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion, stagger, delay]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}