import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { site, footer } from "../../data/content";

// Chapter 08 — Contact and closing sequence.
// Typographic closing moment: invitation to collaborate, real email,
// GitHub/LinkedIn, mailto contact, restrained footer, return-to-top.
export default function ContactChapter() {
  const rootRef = useRef(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const els = rootRef.current.querySelectorAll("[data-contact-copy]");
      gsap.set(els, { opacity: 0, y: 30 });

      gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 65%",
          end: "bottom 20%",
          scrub: 1,
        },
      }).to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.12 });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="contact"
      className="relative min-h-svh bg-black text-white px-5 sm:px-8 py-24 sm:py-32 overflow-hidden"
    >
      <div className="max-w-2xl mx-auto text-center">
        <p data-contact-copy className="text-[10px] tracking-[0.25em] font-bold text-white/40 uppercase mb-6">
          {footer.headline[0].toUpperCase()}
        </p>
        <h2
          data-contact-copy
          className="text-[clamp(3rem,10vw,6rem)] font-extrabold leading-[0.9] tracking-tight mb-8 text-white"
        >
          Let’s build something useful.
        </h2>
        <p data-contact-copy className="text-lg text-white/60 leading-relaxed mb-12 max-w-lg mx-auto">
          I’m available for freelance projects, collaborations, and internships
          that fit around my studies. Send me an email and tell me what you’re
          building.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold tracking-widest text-sm uppercase hover:bg-white/90 transition"
          >
            {footer.emailLabel} {site.email}
          </a>
          <a
            href={site.socials.github}
            target="_blank"
            rel="noreferrer"
            className="text-[11px] font-bold text-white/60 tracking-widest uppercase hover:text-white transition"
          >
            GitHub →
          </a>
          <a
            href={site.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-[11px] font-bold text-white/60 tracking-widest uppercase hover:text-white transition"
          >
            LinkedIn →
          </a>
        </div>

        {/* Restrained animated footer */}
        <footer data-contact-copy className="border-t border-white/10 pt-12 pb-8">
          <p className="text-[10px] tracking-[0.25em] font-bold text-white/30 uppercase">
            {(footer.bottomLine || "(c) 2026 Shaun Takunda Jeranyama").replace(
              /\(c\)/,
              ""
            )}
          </p>
          <button
            onClick={scrollToTop}
            className="mt-6 text-[10px] font-bold tracking-widest text-white/60 hover:text-white transition"
            aria-label="Return to top"
          >
            Return to top
          </button>
        </footer>
      </div>
    </section>
  );
}
