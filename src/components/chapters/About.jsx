import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { about, site } from "../../data/content";
import AboutPic from "../../assets/aboutPic/my pic.jpeg";

// Chapter 06 — About me.
// Editorial layout using the confirmed portrait and existing CV. No generic
// résumé card, no fabricated metrics.
export default function AboutChapter() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const els = rootRef.current.querySelectorAll("[data-about-copy]");
      const portrait = rootRef.current.querySelector("[data-about-image]");

      gsap.set(els, { opacity: 0, y: 30 });

      if (portrait) {
        gsap.fromTo(
          portrait,
          { clipPath: "inset(0 0 16% 0)", scale: 1.035 },
          {
            clipPath: "inset(0 0 0% 0)",
            scale: 1,
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: portrait,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 65%",
          end: "bottom 40%",
          scrub: 1,
        },
      }).to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.12 });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="about"
      className="home-section relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 lg:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="relative">
          <div className="about-portrait relative aspect-[4/5] overflow-hidden" data-about-image>
            <img
              src={AboutPic}
              alt="Shaun Takunda Jeranyama"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.025]"
              loading="lazy"
              decoding="async"
            />
            <span className="absolute bottom-5 left-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
              Shaun Takunda Jeranyama
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <p
            data-about-copy
            className="home-eyebrow mb-5"
          >
            {about.label}
          </p>
          <h2
            data-about-copy
            className="max-w-3xl text-[clamp(2.5rem,6vw,5.25rem)] font-medium leading-[0.96] tracking-[-0.06em]"
          >
            {about.heading}
          </h2>
          <p
            data-about-copy
            className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8"
          >
            {about.paragraph}
          </p>
          <p
            data-about-copy
            className="mt-4 max-w-2xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8"
          >
            {about.approach}
          </p>

          <p data-about-copy className="mt-5 text-sm font-medium text-white/65">
            {about.roleLabel}
          </p>

          <div
            data-about-copy
            className="mt-7 border-l border-white/25 pl-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold text-white">
                {about.experience.role} · {about.experience.organization}
              </p>
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-white/40">
                {about.experience.period}
              </p>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/50">
              {about.experience.description}
            </p>
          </div>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href={about.cv}
              download="Shaun Jeranyama CV.pdf"
              className="home-button home-button--primary"
            >
              {about.cvLabel} <span aria-hidden="true">→</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="home-button home-button--secondary"
            >
              Email me <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
