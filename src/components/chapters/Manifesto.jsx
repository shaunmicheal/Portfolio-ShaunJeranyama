import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { statement } from "../../data/content";

// Chapter 02 — Introduction / manifesto.
// Large editorial typography that reveals on scroll. Spacious composition;
// the typography dominates the section.
export default function Manifesto() {
  const rootRef = useRef(null);
  const lineRef0 = useRef(null);
  const lineRef1 = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.set([lineRef0.current, lineRef1.current], { opacity: 0, y: 30 });

      gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
        },
      })
        .to(lineRef0.current, { opacity: 1, y: 0, duration: 1 }, 0)
        .to(lineRef1.current, { opacity: 1, y: 0, duration: 1 }, 0.25);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="introduction"
      className="min-h-svh bg-white text-black px-5 sm:px-8 py-20 sm:py-32"
    >
      <div className="max-w-3xl mx-auto">
        <p className="text-[10px] tracking-[0.25em] font-bold text-black/40 uppercase mb-10">
          {statement.label}
        </p>
        <h2 className="text-[clamp(3rem,10vw,7rem)] font-extrabold leading-[0.9] tracking-tight mb-10">
          <span ref={lineRef0} data-manifesto-line>
            {statement.lines[0]}
          </span>
          <br />
          <span ref={lineRef1} data-manifesto-line>
            {statement.lines[1]}
          </span>
        </h2>
        <p className="text-lg text-black/60 leading-relaxed max-w-xl">
          Practical software that solves real problems — built with React,
          JavaScript/TypeScript, Node.js, PostgreSQL, and AI-integrated
          automation.
        </p>
      </div>
    </section>
  );
}
