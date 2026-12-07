import { useLayoutEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import projects from "../data/work";
import PlaceholderArt from "../components/PlaceholderArt";
import ProjectVideoPreview from "../components/ProjectVideoPreview";

export default function ProjectPage() {
  const rootRef = useRef(null);
  const { slug } = useParams();

  const archiveProjects = projects.filter((project) => project.inArchive !== false);
  const project = archiveProjects.find((item) => item.slug === slug);
  const index = archiveProjects.findIndex((item) => item.slug === slug);
  const next = archiveProjects[(index + 1) % archiveProjects.length];

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !project || !rootRef.current) return undefined;

    const context = gsap.context(() => {
      const elements = gsap.utils.toArray("[data-case-reveal]", rootRef.current);

      elements.forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 91%",
              once: true,
            },
          }
        );
      });

      const image = rootRef.current.querySelector("[data-case-image]");
      if (image) {
        gsap.fromTo(
          image,
          { scale: 1.045 },
          {
            scale: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: image,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    }, rootRef);

    return () => context.revert();
  }, [slug, project]);

  if (!project) {
    return (
      <main className="case-page case-page--missing">
        <div className="case-page__inner">
          <p className="case-eyebrow">( 404 )</p>
          <h1 className="case-missing__title">
            This project
            <br />
            <span>isn't here.</span>
          </h1>
          <p className="case-intro">
            The page may have moved, or the address may be incorrect.
          </p>
          <Link to="/works" className="case-text-link">
            <span>Explore all projects</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main ref={rootRef} className="case-page">
      <div className="case-page__inner">
        <nav className="case-breadcrumb" aria-label="Breadcrumb">
          <Link to="/works">Works</Link>
          <span aria-hidden="true">/</span>
          <span>{project.name}</span>
        </nav>

        <header className="case-header">
          <div className="case-header__meta">
            <p className="case-eyebrow">{project.category}</p>
            <p className="case-counter" aria-label={`Project ${index + 1} of ${archiveProjects.length}`}>
              {String(index + 1).padStart(2, "0")} / {String(archiveProjects.length).padStart(2, "0")}
            </p>
          </div>

          <h1 className="case-title" data-case-reveal>
            {project.name}
          </h1>

          <p className="case-tagline" data-case-reveal>
            {project.tagline}
          </p>

          <div className="case-header__actions" data-case-reveal>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="case-action case-action--primary">
                Visit live project <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="case-action">
                View repository <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </header>

        <section className="case-media" aria-label="Project media" data-case-reveal>
          <div className="case-media__frame">
            <div className="case-media__image" data-case-image>
              {project.cover ? (
                <img src={project.cover} alt={project.coverAlt} />
              ) : (
                <PlaceholderArt
                  variant={project.artVariant || "dark"}
                  label={`${project.name} — project artwork; no screenshot available`}
                  className="h-full w-full"
                  rounded={false}
                />
              )}
            </div>
          </div>
          <p className="case-media__caption">
            {project.cover ? "Project interface" : "Concept artwork · no project screenshot available"}
          </p>
        </section>

        <section className="case-overview" data-case-reveal>
          <div className="case-section-label">
            <span>01</span>
            <span>Overview</span>
          </div>
          <div className="case-overview__content">
            <h2>What it does.</h2>
            <p>{project.description}</p>
          </div>
        </section>

        {project.previewVideo && (
          <section className="case-video" data-case-reveal>
            <div className="case-section-label">
              <span>02</span>
              <span>Project preview</span>
            </div>
            <ProjectVideoPreview
              key={project.previewVideo}
              name={project.name}
              src={project.previewVideo}
              poster={project.cover}
            />
          </section>
        )}

        <section className="case-details" data-case-reveal>
          <div className="case-section-label">
            <span>{project.previewVideo ? "03" : "02"}</span>
            <span>Project details</span>
          </div>

          <div className="case-details__grid">
            <div className="case-detail">
              <p className="case-detail__label">Category</p>
              <p>{project.category}</p>
            </div>
            <div className="case-detail">
              <p className="case-detail__label">Status</p>
              <p>{project.status}</p>
            </div>
            <div className="case-detail case-detail--wide">
              <p className="case-detail__label">Contribution</p>
              <p>{project.contribution}</p>
            </div>
          </div>
        </section>

        <section className="case-stack" data-case-reveal>
          <div className="case-section-label">
            <span>{project.previewVideo ? "04" : "03"}</span>
            <span>Technology</span>
          </div>
          <div className="case-stack__content">
            <h2>Tools behind the work.</h2>
            <ul className="case-stack__list" aria-label="Technologies used">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="case-next" data-case-reveal>
          <div>
            <p className="case-eyebrow">Continue exploring</p>
            <p className="case-next__label">Next project</p>
            <Link to={`/works/${next.slug}`} className="case-next__title">
              {next.name} <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <Link to="/works" className="case-next__back">
            All projects <span aria-hidden="true">↑</span>
          </Link>
        </footer>
      </div>
    </main>
  );
}
