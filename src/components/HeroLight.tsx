"use client";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LightRays from "@/components/LightRays";
gsap.registerPlugin(ScrollTrigger);
/** Set to false to leave the beam on while scrolling. */
const SCROLL_FADE = true;
const INTRO_DUR = 1.3;
const NAME_OPACITY_FROM = 0.15;
const MOBILE_BP = 640;
/** v1 aimed the sideways beam 3 degrees up across the name. */
const DESKTOP_TILT = -3;
/*
* The v1 beam, static (raysSpeed 0).
* With speed 0 the shader freezes at time 0, which is a different ray pattern from the
* v1 frame Om liked. rayDensity 2.0 + raySharpness 0.9 at time 0 gives the same thin,
* separated streaks around the name (checked in screenshots). Everything else is v1.
*/
const RAYS = {
raysColor: "#ffffff",
raysSpeed: 0,
lightSpread: 0.4,
rayLength: 1.8,
rayDensity: 2.0,
raySharpness: 0.9,
glow: 0.08,
haze: 0.3,
atmosphere: 0,
intensity: 1.25,
pulsating: false,
fadeDistance: 1,
saturation: 0,
followMouse: false,
cursorShadow: false,
clickPulse: false,
noiseAmount: 0,
distortion: 0,
intro: false,
maxDevicePixelRatio: 2,
};
/*
* Only the last stretch of the layer fades, where the rays are already almost gone,
* so the canvas edge never shows and no band crosses the visible beam.
*/
const LAYER_MASK =
"linear-gradient(180deg, #000 0%, #000 72%, rgba(0,0,0,0.55) 86%, transparent 100%)";
type Geo = { top: number; height: number; mobile: boolean; tilt: number };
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
/*
* Layer geometry.
* LightRays places its source at anchor * layer size and scales the rays by
* max(width, height), so the layer's size decides how the beam looks.
*
* Desktop: v1's light box was the hero itself (page top to hero bottom), "left" origin,
* tilt -3. That puts the source just off the left edge at half the hero height. Here the
* layer is twice that tall and centred on the same point, so the source, aim and scale
* are identical to v1, but the rays are no longer cut off at the hero's bottom edge.
* They run on and dissolve by themselves before Selected work.
*
* Mobile: v1 used "top-left" aimed down at the name in a box about 521px tall from the
* page top. Same here.
*/
function measureGeo(layer: HTMLElement, hero: HTMLElement, heading: HTMLElement): Geo {
const parent = (layer.offsetParent as HTMLElement | null) ?? document.body;
const scrollY = window.scrollY;
const pageTopInParent = -(parent.getBoundingClientRect().top + scrollY);
const heroBottom = hero.getBoundingClientRect().bottom + scrollY;
const mobile = window.innerWidth < MOBILE_BP;
if (!mobile) {
const width = layer.clientWidth;
const sourceY = heroBottom / 2;
const height = Math.min(width, heroBottom * 2);
return { top: pageTopInParent + sourceY - height / 2, height, mobile, tilt: DESKTOP_TILT };
}
const height = Math.max(521, heroBottom + 104);
const hr = heading.getBoundingClientRect();
const targetX = hr.left + hr.width * 0.45;
const targetY = hr.top + scrollY + hr.height * 0.5;
const sourceX = 0;
const sourceY = -0.2 * height;
const deg = ((Math.atan2(targetY - sourceY, targetX - sourceX) - Math.PI / 2) * 180) / Math.PI;
return { top: pageTopInParent, height, mobile, tilt: Math.min(90, Math.max(-90, deg)) };
}
export default function HeroLight() {
const layerRef = useRef<HTMLDivElement>(null);
const introRef = useRef<HTMLDivElement>(null);
const [geo, setGeo] = useState<Geo | null>(null);
useLayoutEffect(() => {
const layer = layerRef.current;
const hero = document.getElementById("hero");
const heading = document.getElementById("hero-heading");
if (!layer || !hero || !heading) return;
const update = () => setGeo(measureGeo(layer, hero, heading));
update();
const ro = new ResizeObserver(update);
ro.observe(hero);
window.addEventListener("resize", update);
return () => {
ro.disconnect();
window.removeEventListener("resize", update);
};
}, []);
const ready = geo !== null;
useLayoutEffect(() => {
const intro = introRef.current;
const heading = document.getElementById("hero-heading");
if (!intro || !heading || !ready) return;
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
gsap.set([intro, heading], { opacity: 1 });
return;
}
gsap.set(intro, { opacity: 0 });
gsap.set(heading, { opacity: NAME_OPACITY_FROM });
let tl: gsap.core.Timeline | null = null;
let cancelled = false;
void whenHeroRevealed().then(() => {
if (cancelled) return;
tl = gsap.timeline({ defaults: { ease: "power2.out", duration: INTRO_DUR } });
tl.fromTo(intro, { opacity: 0 }, { opacity: 1 }, 0);
tl.fromTo(heading, { opacity: NAME_OPACITY_FROM }, { opacity: 1 }, 0);
});
return () => {
cancelled = true;
tl?.kill();
};
}, [ready]);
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
// Start at scroll 0. The old start ("top 80%") had already been passed on load,
// because #work begins above 80% of the screen, so the beam loaded about a third
// dimmer before anyone scrolled.
start: 0,
end: "top 25%",
scrub: true,
},
});
return () => {
tween.scrollTrigger?.kill();
tween.kill();
gsap.set(layer, { opacity: 1 });
};
}, []);
const style: CSSProperties = geo
? { top: geo.top, height: geo.height, WebkitMaskImage: LAYER_MASK, maskImage: LAYER_MASK }
: { top: 0, height: 0 };
return (
<div
ref={layerRef}
aria-hidden
className="pointer-events-none absolute right-0 left-0 -z-10 overflow-x-clip"
style={style}
>
<div ref={introRef} className="absolute inset-0" style={{ opacity: 0 }}>
{geo && (
<LightRays
className="h-full w-full"
raysOrigin={geo.mobile ? "top-left" : "left"}
tilt={geo.tilt}
{...RAYS}
/>
)}
</div>
</div>
);
}