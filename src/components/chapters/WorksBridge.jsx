import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { Link } from "react-router-dom";
import { worksIntro } from "../../data/content";

// Chapter 04 — Works bridge.
// Introduces the dedicated /works archive and links to it. Gives visitors a
// clear route from the cinematic homepage into the project index.
export default function WorksBridge() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-bridge-reveal]",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="min-h-svh bg-black text-white px-5 sm:px-8 py-20 sm:py-32 flex flex-col items-center justify-center text-center"
    >
      <div data-bridge-reveal className="max-w-2xl mx-auto">
        <p className="text-[10px] tracking-[0.25em] font-bold text-white/40 uppercase mb-6">
          {worksIntro.statement[0]}
        </p>
        <h2 className="text-[clamp(3rem,10vw,6rem)] font-extrabold leading-[0.9] tracking-tight mb-8 text-white">
          {worksIntro.statement[1]}
        </h2>
        <div className="mt-10 sm:mt-16 flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            to="/works"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold tracking-widest text-sm uppercase hover:bg-black/10 transition"
          >
            {worksIntro.viewAllLabel} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
