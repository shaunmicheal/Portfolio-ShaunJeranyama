import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "../../lib/gsap";
import projects from "../../data/work";
import { featured } from "../../data/content";
import PlaceholderArt from "../PlaceholderArt";

export default function FeaturedWork() {
  const rootRef = useRef(null);
  const featuredProjects = projects.filter((project) => project.featured);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-work-heading]",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.utils.toArray("[data-work-item]", rootRef.current).forEach((item) => {
        const frame = item.querySelector("[data-work-frame]");
        const content = item.querySelector("[data-work-content]");

        gsap
          .timeline({
            scrollTrigger: {
              trigger: item,
              start: "top 78%",
              once: true,
            },
          })
          .fromTo(
            frame,
            {
              clipPath: "inset(0 0 14% 0)",
              opacity: 0.72,
            },
            {
              clipPath: "inset(0 0 0% 0)",
              opacity: 1,
              duration: 1.1,
              ease: "power3.inOut",
            }
          )
          .fromTo(
            content,
            { opacity: 0, x: 20 },
            {
              opacity: 1,
              x: 0,
              duration: 0.75,
              ease: "power3.out",
            },
            0.2
          );
      });
    }, rootRef);

    const media = gsap.matchMedia();

    // Desktop: a more pronounced pull-back with restrained vertical depth.
    media.add("(min-width: 900px)", () => {
      gsap.utils
        .toArray("[data-work-zoom]", rootRef.current)
        .forEach((image) => {
          gsap.fromTo(
            image,
            { scale: 1.16 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: image.closest("[data-work-frame]"),
                start: "top 92%",
                end: "bottom 12%",
                scrub: 0.8,
              },
            }
          );
        });

      gsap.utils
        .toArray("[data-work-parallax]", rootRef.current)
        .forEach((image) => {
          gsap.fromTo(
            image,
            { yPercent: -2 },
            {
              yPercent: 2,
              ease: "none",
              scrollTrigger: {
                trigger: image.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        });
    });

    // Mobile: retain the effect, but reduce its movement.
    media.add("(max-width: 899px)", () => {
      gsap.utils
        .toArray("[data-work-zoom]", rootRef.current)
        .forEach((image) => {
          gsap.fromTo(
            image,
            { scale: 1.08 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: image.closest("[data-work-frame]"),
                start: "top 94%",
                end: "bottom 8%",
                scrub: 0.65,
              },
            }
          );
        });
    });

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="works"
      className="home-section home-section--works px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="work-showcase__intro mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="home-eyebrow mb-4" data-work-heading>
              {featured.label}
            </p>
            <h2
              className="text-[clamp(2.7rem,7vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.06em]"
              data-work-heading
            >
              {featured.heading}
            </h2>
          </div>

          <p
            className="max-w-md text-base leading-7 text-white/55"
            data-work-heading
          >
            A selection of shipped, in-progress, and collaborative work.
            Each project links to its case study, source, and verified demo
            where available.
          </p>
        </div>

        <ol className="work-showcase" aria-label="Featured projects">
          {featuredProjects.map((project, index) => (
            <li key={project.slug}>
              <article
                data-work-item
                className={`work-showcase__item ${
                  index % 2 === 0
                    ? "work-showcase__item--start"
                    : "work-showcase__item--end"
                }`}
              >
                <Link
                  to={`/works/${project.slug}`}
                  data-work-frame
                  className="work-showcase__frame focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
                  aria-label={`View case study: ${project.name}`}
                >
                  {project.cover ? (
                    <img
                      src={project.cover}
                      alt={project.coverAlt}
                      className="work-showcase__image"
                      data-work-parallax
                      data-work-zoom
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div
                      className="work-showcase__placeholder-motion"
                      data-work-parallax
                      data-work-zoom
                    >
                      <PlaceholderArt
                        variant={project.artVariant || "dark"}
                        label={`${project.name} — no project screenshot available`}
                        className="h-full w-full"
                        rounded={false}
                      />
                    </div>
                  )}
                </Link>

                <div data-work-content className="work-showcase__content">
                  <p className="work-showcase__category">{project.category}</p>

                  <h3 className="work-showcase__title">
                    <Link
                      to={`/works/${project.slug}`}
                      className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
                    >
                      {project.name}
                    </Link>
                  </h3>

                  <p className="work-showcase__description">
                    {project.tagline}
                  </p>

                  <ul className="work-showcase__tags" aria-label="Technologies">
                    {project.tags.slice(0, 4).map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="work-showcase__links">
                    <Link
                      to={`/works/${project.slug}`}
                      className="project-card__action"
                    >
                      Case study <span aria-hidden="true">↗</span>
                    </Link>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-card__action"
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-card__action"
                      >
                        Live demo <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <div className="mt-10 sm:mt-14">
          <Link to="/works" className="home-button home-button--secondary">
            View the full archive <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
