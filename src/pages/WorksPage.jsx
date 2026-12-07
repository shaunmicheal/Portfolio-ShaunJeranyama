import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import projects from "../data/work";
import PlaceholderArt from "../components/PlaceholderArt";

const archiveProjects = projects.filter((project) => project.inArchive !== false);

const projectGroups = [
  {
    title: "Software engineering",
    projects: archiveProjects.filter(
      (project) => project.category !== "Visual design"
    ),
  },
  {
    title: "Visual design",
    projects: archiveProjects.filter(
      (project) => project.category === "Visual design"
    ),
  },
];

export default function WorksPage() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const context = gsap.context(() => {
      gsap.utils
        .toArray("[data-archive-card]", rootRef.current)
        .forEach((card) => {
          const media = card.querySelector("[data-archive-zoom]");

          if (!media) return;

          gsap.fromTo(
            media,
            { scale: 1.14 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 92%",
                end: "bottom 18%",
                scrub: 0.75,
              },
            }
          );
        });
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <main className="works-archive">
      <div className="works-archive__inner">
        <header className="works-archive__header">
          <p className="works-archive__eyebrow">Work archive</p>

          <h1 className="works-archive__title">
            Selected
            <br />
            <span>projects.</span>
          </h1>

          <p className="works-archive__intro">
            Software projects and a separate visual-design section. Repository
            and live-project links appear only when available.
          </p>
        </header>

        <div ref={rootRef} className="works-archive__groups">
          {projectGroups
            .filter((group) => group.projects.length > 0)
            .map((group) => (
              <section
                key={group.title}
                className="works-archive__group"
                aria-label={group.title}
              >
                <div className="works-archive__group-heading">
                  <h2>{group.title}</h2>
                  <span>
                    {String(group.projects.length).padStart(2, "0")} projects
                  </span>
                </div>

                <ul className="works-archive__grid">
                  {group.projects.map((project, index) => (
                    <li
                      key={project.slug}
                      data-archive-card
                      className="works-archive__card"
                    >
                      <Link
                        to={`/works/${project.slug}`}
                        className="works-archive__card-link"
                        aria-label={`View case study: ${project.name}`}
                      >
                        <div className="works-archive__media">
                          <div
                            className="works-archive__media-inner"
                            data-archive-zoom
                          >
                            {project.cover ? (
                              <img
                                src={project.cover}
                                alt={project.coverAlt}
                                loading="lazy"
                                decoding="async"
                              />
                            ) : (
                              <PlaceholderArt
                                variant={project.artVariant || "dark"}
                                label={`${project.name} — no project screenshot available`}
                                className="h-full w-full"
                                rounded={false}
                              />
                            )}
                          </div>

                          <span className="works-archive__index">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          {!project.cover && (
                            <span className="works-archive__media-note">
                              Project artwork
                            </span>
                          )}
                        </div>

                        <div className="works-archive__card-copy">
                          <p className="works-archive__category">
                            {project.category}
                          </p>

                          <h3>{project.name}</h3>

                          <p className="works-archive__tagline">
                            {project.tagline}
                          </p>

                          <ul
                            className="works-archive__tags"
                            aria-label="Technologies"
                          >
                            {project.tags.map((tag) => (
                              <li key={tag}>{tag}</li>
                            ))}
                          </ul>

                          <span className="works-archive__case-link">
                            View case study <span aria-hidden="true">↗</span>
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
        </div>
      </div>
    </main>
  );
}
