import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import AboutPic from "../assets/aboutPic/my pic.jpeg";
import { hero, site } from "../data/content";
import { gsap, prefersReducedMotion } from "../lib/gsap";

function Hero() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-reveal]",
        {
          y: 28,
          opacity: 0,
          clipPath: "inset(0 0 12% 0)",
        },
        {
          y: 0,
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.15,
        }
      );
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      aria-label="Introduction"
      className="hero-editorial relative isolate min-h-svh overflow-hidden bg-[#080808] text-[#f1f0ec]"
    >
      <div className="relative mx-auto flex min-h-svh max-w-[1600px] flex-col px-5 pb-5 pt-24 sm:px-8 sm:pb-7 sm:pt-28">
        <div className="hero-editorial__meta flex items-center justify-between border-b border-white/20 pb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">
          <span>Portfolio / 2026</span>
          <span>Zimbabwe</span>
        </div>

        <div className="hero-editorial__body relative flex flex-1 items-center py-12 sm:py-16">
          <div
            className="hero-editorial__portrait"
            data-hero-reveal
            aria-hidden="true"
          >
            <img
              src={AboutPic}
              alt=""
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className="hero-editorial__copy relative z-10">
            <p
              data-hero-reveal
              className="mb-5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/60 sm:text-xs"
            >
              {site.role} <span aria-hidden="true">/</span> Zimbabwe
            </p>

            <h1
              data-hero-reveal
              className="hero-editorial__title font-medium tracking-[-0.075em]"
            >
              Useful software.
              <span className="block text-white/60">Thoughtfully built.</span>
            </h1>

            <p
              data-hero-reveal
              className="mt-6 max-w-md text-sm leading-6 text-white/70 sm:mt-8 sm:text-base sm:leading-7"
            >
              I’m Shaun, a software engineer based in Zimbabwe. {hero.position}
            </p>

            <div data-hero-reveal className="mt-7 flex flex-wrap gap-3 sm:mt-9">
              <Link
                to="/works"
                className="hero-editorial__button hero-editorial__button--primary"
              >
                {hero.workLabel}
                <span aria-hidden="true">↗</span>
              </Link>

              <a
                href="#contact"
                className="hero-editorial__button hero-editorial__button--secondary"
              >
                {hero.contactLabel}
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-editorial__signature flex items-end justify-between gap-4 border-t border-white/20 pt-4 sm:pt-5">
          <span
            data-hero-reveal
            className="wordmark-giant block text-white"
            aria-hidden="true"
          >
            {site.wordmark}
          </span>

          <a
            href="#introduction"
            className="hero-editorial__scroll mb-2 shrink-0 text-[9px] font-medium uppercase tracking-[0.18em] text-white/55 sm:text-[10px]"
          >
            Scroll to explore <span className="ml-1" aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
