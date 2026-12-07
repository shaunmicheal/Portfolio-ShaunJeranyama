import { useLayoutEffect, useRef, useState } from "react";
import { site } from "../data/content";
import { gsap, prefersReducedMotion } from "../lib/gsap";

export default function Preloader() {
  const rootRef = useRef(null);
  const [visible, setVisible] = useState(() => !prefersReducedMotion());

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!visible || !root) return undefined;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      timeline
        .fromTo(
          "[data-loader-wordmark]",
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 0.9,
            ease: "power4.inOut",
          }
        )
        .fromTo(
          "[data-loader-rule]",
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.55,
            ease: "power3.inOut",
          },
          "-=0.35"
        )
        .to(root, {
          yPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
          delay: 0.3,
        });
    }, root);

    return () => context.revert();
  }, [visible]);

  if (!visible) return null;

  return (
    <div ref={rootRef} className="site-loader" aria-hidden="true">
      <div className="site-loader__inner">
        <span className="site-loader__caption">Independent software engineer</span>

        <div className="site-loader__wordmark-wrap">
          <span data-loader-wordmark className="site-loader__wordmark">
            {site.wordmark}
          </span>
        </div>

        <span data-loader-rule className="site-loader__rule" />

        <div className="site-loader__footer">
          <span>Zimbabwe</span>
          <span>Portfolio / 2026</span>
        </div>
      </div>
    </div>
  );
}
