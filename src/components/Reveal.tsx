"use client";

import {
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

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
  style,
  ...rest
}: RevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (stagger != null && stagger > 0) {
      Array.from(el.children).forEach((child, index) => {
        if (child instanceof HTMLElement) {
          child.style.setProperty("--reveal-i", String(index));
        }
      });
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.shown = "";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.shown = "";
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0 }
    );

    // While the Line loader runs, start observing only once it has finished.
    const root = document.documentElement;
    const start = () => observer.observe(el);
    if (root.hasAttribute("data-boot")) {
      window.addEventListener("omboot:done", start, { once: true });
    } else {
      start();
    }

    return () => {
      window.removeEventListener("omboot:done", start);
      observer.disconnect();
    };
  }, [stagger]);

  const mergedStyle = {
    ...(style as CSSProperties | undefined),
    "--reveal-delay": `${delay}s`,
    "--reveal-step": `${stagger ?? 0}s`,
  } as CSSProperties;

  return (
    <Tag
      ref={ref}
      data-reveal={stagger ? "stagger" : ""}
      className={className}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Tag>
  );
}