import { useLayoutEffect, useRef } from "react";
import { hero, site } from "../data/content";
import { gsap, prefersReducedMotion } from "../lib/gsap";

function bookCallHref() {
  return site.bookingUrl || `mailto:${site.email}?subject=Booking%20a%20call%20with%20${encodeURIComponent(site.fullName)}`;
}

// How long a single revealed trail stays visible before dissolving.
const TRAIL_LIFETIME = 3000; // ms
// Minimum cursor travel (CSS px) between two recorded trail points.
const MIN_POINTER_STEP = 6;
// Peak opacity of the reveal wash.
const MAX_ALPHA = 0.45;

function Hero() {
  const rootRef = useRef(null);
  const wordRef = useRef(null);
  const canvasRef = useRef(null);
  const position = hero.position;

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const wordEl = wordRef.current;
    const canvas = canvasRef.current;
    if (!wordEl || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let rect = { left: 0, top: 0, width: 0, height: 0 };
    const updateRect = () => {
      rect = wordEl.getBoundingClientRect();
    };
    updateRect();
    const ro = new ResizeObserver(updateRect);
    ro.observe(wordEl);

    // High-DPI: bitmap sized at device pixel ratio (capped at 2x);
    // all drawing keeps working in CSS pixels.
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resizeCanvas = () => {
      if (!rect.width) return;
      const d = dpr;
      canvas.width = Math.max(1, Math.ceil(rect.width * d));
      canvas.height = Math.max(1, Math.ceil(rect.height * d));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Reveal colour — overridable via --hero-reveal-color-rgb.
    // NOTE: could not be verified against the reference recording (see task notes).
    const rgb = getComputedStyle(document.documentElement)
      .getPropertyValue("--hero-reveal-color-rgb")
      .trim() || "0, 0, 0";

    const trails = [];
    let pointer = { x: 0, y: 0 };
    let hasPointer = false;
    let rafId = null;

    const setPointer = (clientX, clientY) => {
      if (!rect.width) return;
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      hasPointer = true;
      if (rafId === null) rafId = requestAnimationFrame(loop);
    };
    const clearPointer = () => {
      hasPointer = false;
    };

    wordEl.addEventListener("pointerenter", setPointer);
    wordEl.addEventListener("pointerleave", clearPointer);
    wordEl.addEventListener("pointermove", (e) => setPointer(e.clientX, e.clientY));

    const loop = (now) => {
      // Expire trails older than the ~3s reveal lifetime.
      const cutoff = now - TRAIL_LIFETIME;
      let kept = 0;
      for (let i = 0; i < trails.length; i++) {
        if (trails[i].born >= cutoff) trails[kept++] = trails[i];
      }
      trails.length = kept;

      // Record the actual cursor path while inside the wordmark.
      if (hasPointer) {
        const last = trails[trails.length - 1];
        if (
          !last ||
          Math.hypot(pointer.x - last.x, pointer.y - last.y) >= MIN_POINTER_STEP
        ) {
          trails.push({
            x: pointer.x,
            y: pointer.y,
            radius: 40 + Math.random() * 55,
            born: now,
          });
        }
      }

      ctx.clearRect(0, 0, rect.width, rect.height);

      for (const t of trails) {
        const life = Math.max(0, 1 - (now - t.born) / TRAIL_LIFETIME);
        if (life === 0) continue;
        // Smoothstep dissolve: full strength at birth, invisible at ~3s.
        const smooth = life * life * (3 - 2 * life);
        const alpha = MAX_ALPHA * smooth;

        // Gentle organic pulse keeps the edges soft and watery.
        const pulse = 0.9 + 0.15 * Math.sin(now * 0.005 + t.x * 0.02);
        const r = t.radius * pulse;

        const grad = ctx.createRadialGradient(t.x, t.y, 0, t.x, t.y, r);
        grad.addColorStop(0, `rgba(${rgb}, ${alpha})`);
        grad.addColorStop(0.65, `rgba(${rgb}, ${alpha * 0.5})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(t.x, t.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (trails.length > 0 || hasPointer) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    };

    rafId = requestAnimationFrame(loop);

    gsap.fromTo(
      "[data-hero-reveal]",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.1, delay: 0.2 }
    );

    return () => {
      wordEl.removeEventListener("pointerenter", setPointer);
      wordEl.removeEventListener("pointerleave", clearPointer);
      wordEl.removeEventListener("pointermove", setPointer);
      window.removeEventListener("resize", resizeCanvas);
      ro.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col overflow-hidden bg-white text-black"
    >
      {/* Watery, cursor-driven colour reveal painted over the wordmark.
          Replaces the previous SVG turbulence / displacement distortion. */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 z-20 pointer-events-none select-none"
        style={{ display: "block" }}
      />
      {/* Top-left: positioning statement */}
      <div className="px-5 pt-20 sm:px-8 sm:pt-32 flex flex-col justify-between h-full">
        <div data-hero-reveal className="max-w-xl">
          <p className="text-xs font-bold tracking-widest text-black/50 uppercase mb-2">
            {site.role}
          </p>
          <p className="text-[clamp(1.25rem,2.6vw,1.9rem)] font-semibold text-black/85 leading-7">
            {position}
          </p>
          <a
            href={bookCallHref()}
            className="mt-6 inline-block pill-btn pill-btn--dark"
          >
            {hero.bookCallLabel} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      {/* Wordmark: crisp baseline + watery reveal layer */}
      <div className="flex-1 flex items-center justify-center px-2">
        <div className="relative" style={{ minHeight: "40vh" }}>
          {/* Subtle monochrome texture behind the wordmark. */}
          <div className="absolute inset-0 overflow-hidden -z-10">
            <span
              data-hero-reveal
              className="hero-blob left-[10%] top-[20%] h-[22vw] min-h-28 w-[34vw] min-w-56 bg-gradient-to-r from-black/10 via-transparent to-transparent"
              style={{ transform: "rotate(-10deg)", filter: "blur(2px)" }}
            />
            <span
              data-hero-reveal
              className="hero-blob right-[8%] top-[45%] h-[18vw] min-h-24 w-[40vw] min-w-64 bg-gradient-to-l from-black/8 via-transparent to-transparent"
              style={{ transform: "rotate(12deg)", filter: "blur(2px)" }}
            />
          </div>

          {/* Crisp baseline wordmark — legible at rest. */}
          <span
            ref={wordRef}
            data-hero-reveal
            role="text"
            aria-label={site.wordmark}
            className="wordmark-giant relative z-10 text-black select-none"
          >
            {site.wordmark.split("").map((ch) => (
              <span key={ch}>{ch}</span>
            ))}
          </span>
        </div>
      </div>

      {/* Bottom: subtle scroll invitation */}
      <div data-hero-reveal className="px-5 pb-12 sm:px-8">
        <p className="text-[10px] tracking-[0.25em] font-bold text-black/35 uppercase">
          Scroll →
        </p>
      </div>
    </section>
  );
}

export default Hero;