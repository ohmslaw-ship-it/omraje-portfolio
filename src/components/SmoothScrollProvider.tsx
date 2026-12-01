"use client";

import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

import "lenis/dist/lenis.css";

type SmoothScrollContextValue = {
  lenisRef: RefObject<Lenis | null>;
  getHeaderOffset: () => number;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenisRef: { current: null },
  getHeaderOffset: () => 80,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

type SmoothScrollProviderProps = {
  children: ReactNode;
};

export default function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const getHeaderOffset = useCallback(() => {
    const header = document.querySelector<HTMLElement>("header");
    return header?.offsetHeight ?? 80;
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      autoRaf: false,
      anchors: false,
    });
    lenisRef.current = lenis;

    const root = document.documentElement;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.scrollerProxy(root, {
      scrollTop(value) {
        if (arguments.length && value !== undefined) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    ScrollTrigger.defaults({ scroller: root });

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href) return;

      if (href === "#") {
        event.preventDefault();
        lenis.scrollTo(0, { offset: 0 });
        return;
      }

      const id = decodeURIComponent(href.slice(1));
      if (!id) return;

      const el = document.getElementById(id);
      if (!el) return;

      event.preventDefault();
      lenis.scrollTo(el, { offset: -getHeaderOffset() });
    };

    document.addEventListener("click", onAnchorClick, true);

    const onRefresh = () => ScrollTrigger.update();
    ScrollTrigger.addEventListener("refresh", onRefresh);
    ScrollTrigger.refresh();

    let onBootDone: (() => void) | null = null;
    if (root.hasAttribute("data-boot")) {
      lenis.stop();
      onBootDone = () => {
        lenis.start();
        ScrollTrigger.refresh();
      };
      window.addEventListener("omboot:done", onBootDone, { once: true });
    }

    return () => {
      if (onBootDone) window.removeEventListener("omboot:done", onBootDone);
      document.removeEventListener("click", onAnchorClick, true);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      gsap.ticker.remove(onTick);
      ScrollTrigger.scrollerProxy(root, {});
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [reducedMotion, getHeaderOffset]);

  return (
    <SmoothScrollContext.Provider value={{ lenisRef, getHeaderOffset }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}