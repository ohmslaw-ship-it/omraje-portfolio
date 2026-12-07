"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

type PageTransitionContextValue = {
  go: (href: string, label: string) => void;
};

const PageTransitionContext = createContext<PageTransitionContextValue | null>(
  null,
);

function parseHref(href: string): { path: string; hash: string | null } {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) {
    return { path: href, hash: null };
  }
  const path = href.slice(0, hashIndex) || "/";
  const hash = href.slice(hashIndex + 1);
  return { path, hash: hash || null };
}

function doubleRaf(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve());
    });
  });
}

type PathWait = {
  target: string;
  resolve: () => void;
  timeout: ReturnType<typeof setTimeout>;
};

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { lenisRef, getHeaderOffset } = useSmoothScroll();
  const reducedMotion = usePrefersReducedMotion();

  const [overlayOn, setOverlayOn] = useState(false);
  const [label, setLabel] = useState("");

  const overlayRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const domeRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const curveRef = useRef<HTMLDivElement>(null);

  const pathnameRef = useRef(pathname);
  const lockedRef = useRef(false);
  const pathWaitRef = useRef<PathWait | null>(null);

  pathnameRef.current = pathname;

  useEffect(() => {
    const pending = pathWaitRef.current;
    if (pending && pathname === pending.target) {
      clearTimeout(pending.timeout);
      pending.resolve();
      pathWaitRef.current = null;
    }
  }, [pathname]);

  const waitForPathname = useCallback((target: string) => {
    if (pathnameRef.current === target) {
      return Promise.resolve();
    }
    return new Promise<void>((resolve) => {
      const timeout = setTimeout(() => {
        if (pathWaitRef.current?.target === target) {
          pathWaitRef.current = null;
        }
        resolve();
      }, 2500);
      pathWaitRef.current = { target, resolve, timeout };
    });
  }, []);

  const go = useCallback(
    (href: string, transitionLabel: string) => {
      if (lockedRef.current) return;

      if (reducedMotion) {
        router.push(href);
        return;
      }

      const { path, hash } = parseHref(href);
      const curtain = curtainRef.current;
      const dome = domeRef.current;
      const labelEl = labelRef.current;
      const curve = curveRef.current;
      if (!curtain || !dome || !labelEl || !curve) return;

      lockedRef.current = true;
      setLabel(transitionLabel);
      setOverlayOn(true);

      const run = async () => {
        try {
          lenisRef.current?.stop();

          await new Promise<void>((resolve) => {
            requestAnimationFrame(() => {
              const H = window.innerHeight;
              const domeH = dome.offsetHeight;

              gsap.set(curtain, { y: H + domeH });
              gsap.set(dome, { scaleY: 1 });
              gsap.set(labelEl, { opacity: 0, y: 16 });
              gsap.set(curve, { scaleY: 1 });

              const enter = gsap.timeline({ onComplete: resolve });
              enter.to(
                curtain,
                { y: 0, duration: 0.6, ease: "power3.inOut" },
                0,
              );
              enter.to(
                dome,
                { scaleY: 0.15, duration: 0.3, ease: "power2.out" },
                0.3,
              );
              enter.fromTo(
                labelEl,
                { opacity: 0, y: 16 },
                { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" },
                0.3,
              );
            });
          });

          router.push(path, { scroll: false });

          await waitForPathname(path);
          await doubleRaf();

          const lenis = lenisRef.current;
          if (hash) {
            const id = decodeURIComponent(hash);
            const el = document.getElementById(id);
            if (el) {
              if (lenis) {
                lenis.scrollTo(el, {
                  immediate: true,
                  force: true,
                  offset: -getHeaderOffset(),
                });
              } else {
                el.scrollIntoView();
              }
            } else if (lenis) {
              lenis.scrollTo(0, { immediate: true, force: true });
            } else {
              window.scrollTo(0, 0);
            }
          } else if (lenis) {
            lenis.scrollTo(0, { immediate: true, force: true });
          } else {
            window.scrollTo(0, 0);
          }
          ScrollTrigger.refresh();

          await new Promise((r) => setTimeout(r, 150));

          await new Promise<void>((resolve) => {
            requestAnimationFrame(() => {
              const H = window.innerHeight;
              const curveH = curve.offsetHeight;

              const exit = gsap.timeline({ onComplete: resolve });
              exit.to(
                labelEl,
                { opacity: 0, y: -24, duration: 0.25, ease: "power3.out" },
                0,
              );
              exit.to(
                curtain,
                { y: -(H + curveH), duration: 0.75, ease: "power4.inOut" },
                0,
              );
              exit.to(
                curve,
                { scaleY: 0.15, duration: 0.35, ease: "power2.out" },
                0.4,
              );
            });
          });
        } finally {
          overlayRef.current?.classList.remove("is-on");
          const els = [curtain, dome, labelEl, curve];
          gsap.set(els, { clearProps: "all" });
          setOverlayOn(false);
          lockedRef.current = false;
          lenisRef.current?.start();
        }
      };

      void run();
    },
    [
      reducedMotion,
      router,
      lenisRef,
      getHeaderOffset,
      waitForPathname,
    ],
  );

  return (
    <PageTransitionContext.Provider value={{ go }}>
      {children}
      <div
        ref={overlayRef}
        id="om-pt"
        className={overlayOn ? "is-on" : undefined}
        aria-hidden="true"
      >
        <div className="pt-curtain" ref={curtainRef}>
          <div className="pt-dome" ref={domeRef} />
          <div className="pt-label" ref={labelRef}>
            {label}
          </div>
          <div className="pt-curve" ref={curveRef} />
        </div>
      </div>
    </PageTransitionContext.Provider>
  );
}

export function usePageTransition(): PageTransitionContextValue {
  const ctx = useContext(PageTransitionContext);
  if (!ctx) {
    throw new Error("usePageTransition must be used within PageTransitionProvider");
  }
  return ctx;
}