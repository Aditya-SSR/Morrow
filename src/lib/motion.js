export const MOTION_EASE = "power3.out";

export const REVEAL_FROM = {
  opacity: 0,
  y: 8,
  filter: "blur(12px)",
};

export const REVEAL_TO = {
  opacity: 1,
  y: 0,
  filter: "blur(0px)",
  duration: 0.72,
  stagger: 0.025,
  ease: "power3.out",
};

export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
