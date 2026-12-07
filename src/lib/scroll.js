// Tiny holder for the active Lenis instance so components that are
// not ancestors of <SmoothScroll /> can scroll to anchors.

let lenisInstance = null;

export function setLenis(instance) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

export function scrollToTarget(target) {
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = getLenis();
  if (lenis && typeof lenis.scrollTo === "function") {
    lenis.scrollTo(target, {
      offset: 0,
      duration: reduceMotion ? 0 : 1.4,
      immediate: reduceMotion,
    });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: reduceMotion ? "auto" : "smooth" });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}
