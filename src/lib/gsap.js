import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register once, centrally. Every animated component imports
// gsap / ScrollTrigger from here instead of registering again.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
