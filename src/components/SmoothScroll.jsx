import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";
import { setLenis } from "../lib/scroll";
import { motion } from "../data/content";

// Lenis + ScrollTrigger integration using the official pattern:
// Lenis drives a native-like scroll, ScrollTrigger stays in sync
// via lenis scroll events and the GSAP ticker (no competing rafs).
function SmoothScroll() {
  useEffect(() => {
    if (!motion.smoothScroll || prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}

export default SmoothScroll;
