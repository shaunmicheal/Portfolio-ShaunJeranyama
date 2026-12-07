import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../../lib/gsap";

import BackendCertificate from "../../assets/certifications/Developing Back-End Apps with Node.js and Express.png";
import PythonCertificate from "../../assets/certifications/Python.png";
import SoftwareEngineeringCertificate from "../../assets/certifications/Software Engineering.png";

const completed = [
  {
    title: "Developing Back-End Apps with Node.js and Express",
    issuer: "IBM",
    platform: "Coursera",
    date: "31 August 2026",
    image: BackendCertificate,
  },
  {
    title: "Crash Course on Python",
    issuer: "Google",
    platform: "Coursera",
    date: "10 July 2026",
    image: PythonCertificate,
  },
  {
    title: "Introduction to Software Engineering",
    issuer: "IBM",
    platform: "Coursera",
    date: "2 August 2026",
    image: SoftwareEngineeringCertificate,
  },
];

const inProgress = [
  {
    title: "IBM AI Engineering",
    provider: "IBM · Coursera",
  },
  {
    title: "Google IT Support",
    provider: "Google · Coursera",
  },
];

export default function CertificationsChapter() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const items = rootRef.current.querySelectorAll("[data-cert-reveal]");

      gsap.fromTo(
        items,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="certifications"
      className="home-section home-section--soft certifications-section px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="certifications-heading"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="certifications-section__header">
          <p className="home-eyebrow mb-4">Professional development</p>

          <h2
            id="certifications-heading"
            className="max-w-4xl text-[clamp(2.7rem,7vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.06em]"
          >
            Learning that moves the work forward.
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-white/55 sm:text-lg">
            Selected courses and structured learning that support my ongoing
            software engineering practice.
          </p>
        </header>

        <div className="certifications-grid">
          {completed.map((certificate) => (
            <article
              key={certificate.title}
              className="certification-item"
              data-cert-reveal
            >
              <a
                className="certification-item__image-link"
                href={certificate.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`View certificate: ${certificate.title}`}
              >
                <img
                  className="certification-item__image"
                  src={certificate.image}
                  alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="certification-item__image-caption">
                  View certificate <span aria-hidden="true">↗</span>
                </span>
              </a>

              <div className="certification-item__details">
                <p className="certification-item__status">Completed</p>
                <h3>{certificate.title}</h3>
                <p className="certification-item__issuer">
                  {certificate.issuer} <span>·</span> {certificate.platform}
                </p>
                <p className="certification-item__date">
                  Issued {certificate.date}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="certifications-progress" data-cert-reveal>
          <div className="certifications-progress__intro">
            <p className="home-eyebrow">Currently learning</p>
            <h3>Continuing to build.</h3>
          </div>

          <ul className="certifications-progress__list">
            {inProgress.map((course) => (
              <li key={course.title}>
                <div>
                  <h4>{course.title}</h4>
                  <p>{course.provider}</p>
                </div>
                <span>In progress</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
