import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { showreel } from "../data/content";
import PlaceholderArt from "./PlaceholderArt";

// Chapter 05 — Full-screen showreel with cinematic zoom-out transition.
// Scroll drives the media frame's scale-down (zoom-out), revealing the
// following content naturally beneath. Pin releases without jumps, flashes,
// or layout shifts. On mobile, a shorter, simpler interaction avoids
// excessive pinning.
export default function StatementVideo() {
  const rootRef = useRef(null);
  const mediaRef = useRef(null);
  const overlayRef = useRef(null);
  const isMobile = window.innerWidth < 768;

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const media = mediaRef.current;
      const overlay = overlayRef.current;
      if (!media || !overlay) return;

      // Mobile: shorter scroll range, milder scale — no long pin.
      const end = isMobile ? "+=100vh" : "+=250%";
      const targetScale = isMobile ? 0.85 : 0.55;

      gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
        .to(
          media,
          {
            scale: targetScale,
            transformOrigin: "center center",
            ease: "none",
          },
          0
        )
        .to(
          overlay,
          { opacity: 0, y: -60, ease: "none" },
          0
        );
    }, rootRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[100vh] bg-black text-white overflow-hidden"
    >
      {/* Media frame — full-screen at rest, scales down (zooms out) on scroll. */}
      <div ref={mediaRef} className="absolute inset-0 w-full h-full">
        {showreel.video ? (
          <video
            src={showreel.video}
            poster={showreel.videoPoster || undefined}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <PlaceholderArt
            variant="dark"
            label="Showreel placeholder — drop a video at /media/showreel.mp4 to use real footage"
            className="w-full h-full"
            rounded={false}
          />
        )}
      </div>

      {/* Overlay headline — fades and lifts as the media zooms out. */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-10 flex flex-col items-start justify-center px-5 sm:px-8 pb-32"
      >
        <p className="text-[10px] tracking-[0.25em] font-bold text-white/40 uppercase mb-4">
          ( 05 / Showreel )
        </p>
        <h2 className="text-[clamp(2.5rem,8vw,5rem)] font-extrabold leading-[0.95] tracking-tight text-white">
          Work in motion.
        </h2>
      </div>
    </section>
  );
}

