import { useLayoutEffect, useRef, useCallback } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../../lib/gsap";
import { Link } from "react-router-dom";
import projects from "../../data/work";
import { featured } from "../../data/content";

// Chapter 03 — Featured work.
// Horizontally scrolling project showcase controlled by vertical scrolling.
// Pin the section, scrub horizontal movement as the user scrolls down.
export default function FeaturedWork() {
  const rootRef = useRef(null);
  const trackRef = useRef(null);

  const featuredProjects = projects.filter((p) => p.featured);

  const measureItems = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = rootRef.current;
      if (!track || !section) return;

      // Wait for images to load, then measure and refresh.
      const imgs = track.querySelectorAll("img");
      const loaded = Array.from(imgs).map(
        (img) =>
          new Promise((res) => {
            if (img.complete) res();
            else img.addEventListener("load", res, { once: true });
          })
      );

      Promise.all(loaded).then(() => {
        measureItems();
        ScrollTrigger.refresh();
      });

      const scrollRange = () => {
        const trackWidth = track.scrollWidth;
        const viewportWidth = window.innerWidth;
        return Math.max(0, trackWidth - viewportWidth);
      };

      gsap.to(track, {
        x: () => -scrollRange(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${scrollRange()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      window.addEventListener("resize", measureItems);
      return () => {
        window.removeEventListener("resize", measureItems);
      };
    }, rootRef);

    return () => ctx.revert();
  }, [measureItems]);

  return (
    <section
      ref={rootRef}
      id="works"
      className="relative min-h-svh bg-white text-black px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-12">
          <p className="text-[10px] tracking-[0.25em] font-bold text-black/40 uppercase mb-2">
            {featured.label}
          </p>
          <h2 className="text-[clamp(2.5rem,8vw,5rem)] font-extrabold leading-[0.95] tracking-tight mb-6">
            {featured.heading}
          </h2>
          <p className="text-lg text-black/60 leading-relaxed max-w-lg">
            A selection of real projects — from school management systems to
            brand experiences — built with React, Node.js, and practical
            engineering.
          </p>
        </div>

        {/* Horizontal track, driven by vertical scroll via GSAP above. */}
        <div
          ref={trackRef}
          className="work-track flex gap-12 min-w-[max-content] pb-20 sm:pb-32"
          data-work-track
        >
          {featuredProjects.map((project, index) => (
            <article
              key={project.slug}
              data-work-item
              className="work-item shrink-0 w-[320px] sm:w-[360px] md:w-[420px] flex flex-col gap-4 group cursor-pointer"
            >
              <span className="text-[10px] tracking-[0.2em] font-bold text-black/30 uppercase">
                0{index + 1}
              </span>
              <div className="relative overflow-hidden rounded-[2px] bg-black/5 aspect-[4/3]">
                <img
                  src={project.cover}
                  alt={project.coverAlt}
                  className="work-image w-full h-full object-cover transition-transform duration-700 ease group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl font-extrabold leading-[1.1] group-hover:text-black/70 transition-colors">
                {project.name}
              </h3>
              <p className="text-sm text-black/50 leading-relaxed">
                {project.tagline}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] border border-black/20 px-2 py-0.5 rounded text-black/40 tracking-[0.12em] uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link to={`/works/${project.slug}`} className="mt-auto block">
                <span className="inline-block text-[11px] font-bold text-black tracking-widest group-hover:translate-x-1 transition-transform">
                  Case study →
                </span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 sm:mt-16">
          <Link
            to="/works"
            className="inline-flex items-center gap-2 pill-btn pill-btn--dark"
          >
            View all works <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
