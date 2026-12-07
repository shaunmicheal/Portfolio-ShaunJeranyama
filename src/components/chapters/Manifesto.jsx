import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { statement } from "../../data/content";

export default function Manifesto() {
  const rootRef = useRef(null);
  const firstLineRef = useRef(null);
  const secondLineRef = useRef(null);
  const paragraphRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 72%",
            once: true,
          },
        })
        .fromTo(
          [firstLineRef.current, secondLineRef.current, paragraphRef.current],
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.12,
          }
        );
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="introduction"
      aria-labelledby="manifesto-heading"
      className="manifesto-section px-5 py-28 sm:px-8 sm:py-36 lg:py-44"
    >
      <div className="manifesto-section__inner mx-auto max-w-[1440px]">
        <p className="manifesto-section__label">{statement.label}</p>

        <h2
          id="manifesto-heading"
          className="manifesto-section__heading"
        >
          <span ref={firstLineRef} className="manifesto-section__line">
            {statement.lines[0]}
          </span>
          <span
            ref={secondLineRef}
            className="manifesto-section__line manifesto-section__line--offset"
          >
            {statement.lines[1]}
          </span>
        </h2>

        <p ref={paragraphRef} className="manifesto-section__copy">
          {statement.paragraph}
        </p>
      </div>
    </section>
  );
}
