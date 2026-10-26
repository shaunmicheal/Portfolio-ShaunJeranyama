import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import projects from "../data/work";

// Chapter 04 — Dedicated work archive at /works.
// Genuine project index: real previews, descriptions, tech tags, links to
// individual case studies at /works/:slug. Not just the homepage title
// changed.
export default function WorksPage() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = rootRef.current.querySelectorAll("[data-work-card]");
      gsap.set(items, { opacity: 0, y: 30 });

      gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 60%",
          end: "bottom 20%",
          scrub: 1,
        },
      }).to(items, { opacity: 1, y: 0, duration: 1, stagger: 0.1 });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-white text-black px-5 sm:px-8 py-24 sm:py-32">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-16">
          <p className="text-[10px] tracking-[0.25em] font-bold text-black/40 uppercase mb-2">
            ( 04 / Work archive )
          </p>
          <h1 className="text-[clamp(3rem,10vw,7rem)] font-extrabold leading-[0.9] tracking-tight mb-6">
            Selected projects
          </h1>
          <p className="text-lg text-black/60 leading-relaxed max-w-xl">
            A considered index of real work — each project links to its own
            case study. Built with React, Node.js, PostgreSQL, and practical
            engineering.
          </p>
        </div>

        <ul ref={rootRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <li
              key={project.slug}
              data-work-card
              className="border border-black/10 p-8 sm:p-10 rounded-[2px] group hover:border-black/20 transition-colors flex flex-col h-full"
            >
              <Link to={`/works/${project.slug}`} className="flex flex-col gap-4 h-full">
                <div className="relative overflow-hidden rounded-[2px] bg-black/5 aspect-[4/3] group-hover:scale-105 transition-transform duration-700">
                  <img
                    src={project.cover}
                    alt={project.coverAlt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <span className="text-[10px] tracking-[0.2em] font-bold text-black/30 uppercase">
                  0{index + 1}
                </span>
                <h3 className="text-xl font-extrabold leading-[1.1] group-hover:text-black/70 transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-black/50 leading-relaxed flex-1">
                  {project.tagline}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] border border-black/20 px-2.5 py-0.5 rounded text-black/40 tracking-[0.12em] uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-6 inline-block text-[11px] font-bold text-black tracking-widest group-hover:translate-x-1 transition-transform">
                  Case study →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

