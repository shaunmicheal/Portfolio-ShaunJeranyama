import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { skills } from "../../data/content";

export default function SkillsChapter() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const groups = rootRef.current.querySelectorAll("[data-skill-group]");

      gsap.fromTo(
        groups,
        { opacity: 0, x: 22 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 72%",
            once: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="skills"
      className="home-section home-section--soft relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 max-w-3xl md:mb-16">
          <p className="home-eyebrow mb-4">{skills.label}</p>
          <h2 id="skills-heading" className="text-[clamp(2.7rem,7vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.06em]">
            {skills.heading}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/55 sm:text-lg">
            Technologies grounded in the projects and work shown here.
          </p>
        </div>

        <div className="skills-grid">
          {skills.groups.map((group) => (
            <section
              key={group.title}
              data-skill-group
              className="skill-group"
              aria-label={group.title}
            >
              <h3 className="mb-5 text-sm font-semibold tracking-wide text-white/85">
                {group.title}
              </h3>

              <ul className="skill-group__list">
                {group.items.map((item) => (
                  <li key={item} className="skill-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
