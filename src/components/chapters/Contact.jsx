import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import { site, footer } from "../../data/content";

export default function ContactChapter() {
  const rootRef = useRef(null);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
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
      className="home-section home-section--contact relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p data-contact-copy className="home-eyebrow mb-6 justify-center">
          {footer.headline[0].toUpperCase()}
        </p>
        <h2
          data-contact-copy
          className="text-[clamp(3rem,8vw,6.6rem)] font-medium leading-[0.94] tracking-[-0.06em]"
        >
          {footer.headline[1]}
        </h2>
        <p data-contact-copy className="mx-auto mb-10 mt-6 max-w-xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8">
          I’m open to software engineering opportunities, thoughtful
          collaborations, and projects that solve meaningful problems.
          If you’re building something useful, I’d be glad to hear about it.
        </p>

        <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={`mailto:${site.email}`}
            className="home-button home-button--primary"
          >
            {footer.emailLabel} <span aria-hidden="true">↗</span>
          </a>
          <a
            href={site.socials.github}
            target="_blank"
            rel="noreferrer"
            className="home-button home-button--secondary"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a
            href={site.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="home-button home-button--secondary"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p data-contact-copy className="mb-14 text-sm text-white/45">
          Or email me directly at{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-white/75 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
          >
            {site.email}
          </a>
        </p>

        <footer data-contact-copy className="home-footer">
          <a href="#top" className="home-footer__brand" aria-label="Return to top">
            {site.headerMark}
          </a>
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            <a href="#introduction">Approach</a>
            <a href="#works">Selected work</a>
            <Link to="/works">Archive</Link>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
          </nav>
          <p>{footer.bottomLine.replace(/\(c\)\s*/, "© ")}</p>
          <button onClick={scrollToTop} className="home-footer__top">
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
