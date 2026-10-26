import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { skills } from "../../data/content";

// Chapter 07 — Skills, approach, capabilities.
// Editorial groups rather than rounded cards. Revealed with paced animations.
export default function SkillsChapter() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const els = rootRef.current.querySelectorAll("[data-skill-group]");
      gsap.set(els, { opacity: 0, y: 30 });

      gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 65%",
          end: "bottom 30%",
          scrub: 1,
        },
      }).to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.15 });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="skills"
      className="relative min-h-svh bg-white text-black px-5 sm:px-8 py-24 sm:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-12">
          <p className="text-[10px] tracking-[0.25em] font-bold text-black/40 uppercase mb-2">
            {skills.label}
          </p>
          <h2 className="text-[clamp(2.5rem,8vw,5rem)] font-extrabold leading-[0.95] tracking-tight mb-6">
            {skills.heading}
          </h2>
          <p className="text-lg text-black/60 leading-relaxed max-w-lg mb-2">
            Technologies I work with, grouped by discipline. Every item here is
            confirmed by actual project work — no padding.
          </p>
          <p className="text-[11px] tracking-[0.15em] font-bold text-black/30 uppercase">
            Stack: React · TypeScript · Node.js · PostgreSQL · Tailwind CSS
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.groups.map((group) => (
            <div
              key={group.title}
              data-skill-group
              className="group border border-black/10 p-8 sm:p-10 rounded-[2px] hover:border-black/20 transition-colors"
            >
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-black/50 mb-6">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="text-lg font-medium leading-7 group-hover:text-black/80 transition-colors">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
