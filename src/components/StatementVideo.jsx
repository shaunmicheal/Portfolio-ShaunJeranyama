import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { showreel } from "../data/content";
import PlaceholderArt from "./PlaceholderArt";

export default function StatementVideo() {
  const rootRef = useRef(null);
  const mediaRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaRef.current,
        { scale: 0.96, opacity: 0.55 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "center center",
            scrub: 0.6,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Engineering approach"
      className="home-section home-section--interlude px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div
          ref={mediaRef}
          className="interlude-frame relative flex min-h-[360px] items-end overflow-hidden p-6 sm:min-h-[480px] sm:p-10 lg:min-h-[560px]"
        >
          {showreel.video ? (
            <video
              src={showreel.video}
              poster={showreel.videoPoster || undefined}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <PlaceholderArt
              variant="dark"
              label="Abstract artwork — no showreel video is currently available"
              className="absolute inset-0"
              rounded={false}
            />
          )}
          <div className="interlude-glow absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 max-w-2xl">
            <p className="home-eyebrow mb-4">{showreel.label}</p>
            <h2 className="text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.06em]">
              Good software is built one clear decision at a time.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
