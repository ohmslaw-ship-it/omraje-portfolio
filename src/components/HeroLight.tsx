"use client";
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LightRays from "@/components/LightRays";
gsap.registerPlugin(ScrollTrigger);
/** Set to false to leave the beam on while scrolling. */
const SCROLL_FADE = true;
const HEADER_OFFSET = 80;
const LAYER_VH = 140;
const INTRO_DUR = 1.3;
const NAME_OPACITY_FROM = 0.15;
const ORIGIN = { anchor: [0, -0.2] as const, dir: [0, 1] as const };
const RAYS = {
  raysOrigin: "top-left" as const,
  raysColor: "#ffffff",
  raysSpeed: 0.5,
  lightSpread: 0.4,
  rayLength: 0.45,
  rayDensity: 1.6,
  raySharpness: 0.75,
  glow: 0.08,
  haze: 0.35,
  atmosphere: 0,
  intensity: 1.25,
  pulsating: false,
  fadeDistance: 0.5,
  saturation: 0,
  followMouse: false,
  cursorShadow: false,
  clickPulse: false,
  noiseAmount: 0,
  distortion: 0,
  intro: false,
  maxDevicePixelRatio: 2,
};
const LAYER_MASK =
  "linear-gradient(180deg, #000 0%, #000 32%, rgba(0,0,0,0.55) 42%, rgba(0,0,0,0.18) 50%, transparent 56%)";
function computeTilt(layer: HTMLElement, heading: HTMLElement) {
  const lr = layer.getBoundingClientRect();
  const hr = heading.getBoundingClientRect();
  const sx = ORIGIN.anchor[0] * layer.clientWidth;
  const sy = ORIGIN.anchor[1] * layer.clientHeight;
  const tx = hr.left - lr.left + hr.width * 0.45;
  const ty = hr.top - lr.top + hr.height * 0.5;
  const want = Math.atan2(ty - sy, tx - sx);
  const base = Math.atan2(ORIGIN.dir[1], ORIGIN.dir[0]);
  const deg = ((want - base) * 180) / Math.PI;
  return Math.min(90, Math.max(-90, deg));
}
function whenHeroRevealed(): Promise<void> {
  const root = document.documentElement;
  if (!root.hasAttribute("data-boot")) return Promise.resolve();
  if (root.getAttribute("data-boot") === "open") return Promise.resolve();
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      mo.disconnect();
      window.removeEventListener("omboot:done", done);
      resolve();
    };
    const mo = new MutationObserver(() => {
      const value = root.getAttribute("data-boot");
      if (value === "open" || value === null) done();
    });
    mo.observe(root, { attributes: true, attributeFilter: ["data-boot"] });
    window.addEventListener("omboot:done", done, { once: true });
  });
}
export default function HeroLight() {
  const layerRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<number | null>(null);
  useLayoutEffect(() => {
    const layer = layerRef.current;
    const heading = document.getElementById("hero-heading");
    if (!layer || !heading) return;
    const updateTilt = () => setTilt(computeTilt(layer, heading));
    updateTilt();
    const ro = new ResizeObserver(updateTilt);
    ro.observe(layer);
    ro.observe(heading);
    window.addEventListener("resize", updateTilt);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateTilt);
    };
  }, []);
  useLayoutEffect(() => {
    const intro = introRef.current;
    const heading = document.getElementById("hero-heading");
    if (!intro || !heading) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(intro, { opacity: 1 });
      gsap.set(heading, { opacity: 1 });
      return;
    }
    gsap.set(intro, { opacity: 0 });
    gsap.set(heading, { opacity: NAME_OPACITY_FROM });
    let tl: gsap.core.Timeline | null = null;
    let cancelled = false;
    whenHeroRevealed().then(() => {
      if (cancelled) return;
      tl = gsap.timeline({
        defaults: { ease: "power2.out", duration: INTRO_DUR },
      });
      tl.to(intro, { opacity: 1 }, 0);
      tl.to(heading, { opacity: 1 }, 0);
    });
    return () => {
      cancelled = true;
      tl?.kill();
    };
  }, []);
  useLayoutEffect(() => {
    if (!SCROLL_FADE) return;
    const layer = layerRef.current;
    if (!layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.to(layer, {
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: "#work",
        start: "top 80%",
        end: "top 18%",
        scrub: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(layer, { opacity: 1 });
    };
  }, []);
  return (
    <div
      ref={layerRef}
      aria-hidden
      className="pointer-events-none absolute right-0 left-0 -z-10 overflow-x-clip"
      style={{
        top: -HEADER_OFFSET,
        height: `${LAYER_VH}vh`,
        WebkitMaskImage: LAYER_MASK,
        maskImage: LAYER_MASK,
      }}
    >
      <div ref={introRef} className="absolute inset-0 opacity-0">
        {tilt !== null && (
          <LightRays className="h-full w-full" tilt={tilt} {...RAYS} />
        )}
      </div>
    </div>
  );
}