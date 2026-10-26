import { useLayoutEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import projects from "../data/work";

// Individual project case-study page at /works/:slug.
// Every slug from work.js resolves correctly; unknown slugs fall through to
// the NotFound route via the router's * path (handled in App.jsx).
export default function ProjectPage() {
  const rootRef = useRef(null);
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !project) return;

    const ctx = gsap.context(() => {
      const els = rootRef.current.querySelectorAll("[data-case-reveal]");
      gsap.set(els, { opacity: 0, y: 30 });

      gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 60%",
          end: "bottom 20%",
          scrub: 1,
        },
      }).to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.1 });
    }, rootRef);

    return () => ctx.revert();
  }, [slug, project]);
  if (!project) {
    return (
      <main className="bg-white px-5 pb-24 pt-28 text-black sm:px-8">
        <h1 className="display-tight text-[clamp(3rem,10vw,6rem)] font-extrabold">
          Project not found.
        </h1>
        <Link to="/works" className="text-link mt-6 inline-block">
          Back to all works →
        </Link>
      </main>
    );
  }

  return (
    <main ref={rootRef} className="bg-white px-5 pb-24 pt-28 text-black sm:px-8">
      <div className="max-w-[1200px] mx-auto">
        <p className="text-[10px] tracking-[0.25em] font-bold text-black/40 uppercase mb-4">
          ( {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} )
        </p>
        <h1 className="display-tight text-[clamp(2.5rem,8vw,5rem)] font-extrabold leading-[0.95] tracking-tight mb-6" data-case-reveal>
          {project.name}
        </h1>
        <p className="text-lg text-black/60 leading-relaxed mb-8 max-w-2xl" data-case-reveal>
          {project.tagline}
        </p>

        <div className="mb-16" data-case-reveal>
          <div className="relative overflow-hidden rounded-[2px] bg-black/5 aspect-[3/2] mb-8">
            <img
              src={project.cover}
              alt={project.coverAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-black/60 leading-relaxed max-w-2xl">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-12" data-case-reveal>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] border border-black/20 px-2.5 py-0.5 rounded text-black/40 tracking-[0.12em] uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-6 mb-20" data-case-reveal>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-bold tracking-widest text-sm uppercase hover:bg-black/90 transition"
            >
              Live project ↗
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-bold text-black tracking-widest uppercase hover:text-black/70 transition"
            >
              GitHub ↗
            </a>
          )}
        </div>

        <div className="border-t border-black/10 pt-12" data-case-reveal>
          <p className="text-[10px] tracking-[0.25em] font-bold text-black/40 uppercase mb-4">
            Next project
          </p>
          <Link to={`/works/${next.slug}`} className="text-3xl font-extrabold text-black hover:text-black/70 transition">
            {next.name} →
          </Link>
        </div>
      </div>
    </main>
  );
}

