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
      className="home-section home-section--bridge relative flex min-h-[65svh] flex-col items-center justify-center overflow-hidden px-5 py-24 text-center sm:px-8 sm:py-32"
    >
      <div data-bridge-reveal className="relative z-10 mx-auto max-w-3xl">
        <p className="home-eyebrow mb-6">
          {worksIntro.statement[0]}
        </p>
        <h2 className="text-[clamp(3rem,9vw,7rem)] font-medium leading-[0.92] tracking-[-0.06em]">
          {worksIntro.statement[1]}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/55 sm:text-lg">
          Browse the complete collection, from software products and prototypes
          to a separate visual-design project.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-6 sm:mt-12 sm:flex-row">
          <Link
            to="/works"
            className="home-button home-button--secondary"
          >
            {worksIntro.viewAllLabel} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
