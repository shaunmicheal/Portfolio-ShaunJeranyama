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
      gsap.set(els, { opacity: 0, y: 30 });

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
      className="relative min-h-svh bg-white text-black px-5 sm:px-8 py-24 sm:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Portrait — deliberate image composition, left column on desktop */}
        <div className="lg:col-span-6 relative">
          <div className="relative overflow-hidden rounded-[2px] aspect-[4/5] bg-black/5">
            <img
              src={AboutPic}
              alt="Shaun Takunda Jeranyama"
              className="w-full h-full object-cover object-top transition-transform duration-1000 ease group-hover:scale-105"
            />
          </div>
        </div>

        {/* Copy — right column on desktop */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p
            data-about-copy
            className="text-[10px] tracking-[0.25em] font-bold text-black/40 uppercase mb-6"
          >
            {about.label}
          </p>
          <h2
            data-about-copy
            className="text-[clamp(2.5rem,8vw,5rem)] font-extrabold leading-[0.95] tracking-tight mb-8"
          >
            Practical software, built with intention.
          </h2>
          <p
            data-about-copy
            className="text-lg text-black/60 leading-relaxed mb-8 max-w-xl"
          >
            {about.paragraph}
          </p>
          <p
            data-about-copy
            className="text-lg text-black/60 leading-relaxed mb-10 max-w-xl"
          >
            {about.approach}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={about.cv}
              className="inline-flex items-center gap-2 pill-btn pill-btn--dark"
            >
              {about.cvLabel} <span aria-hidden="true">→</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-[11px] font-bold text-black tracking-widest uppercase hover:text-black/70 transition"
            >
              Email me <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
