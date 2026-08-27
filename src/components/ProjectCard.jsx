import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function ProjectCard({ project }) {
  return (
    <div className="bg-[var(--color-dark-bg)] border border-[var(--color-sand-muted)]/15 rounded-2xl overflow-hidden flex flex-col hover:border-[var(--color-sand-muted)]/50 hover:-translate-y-2 transition duration-300 group shadow-lg">
      <div className="relative w-full h-56 bg-zinc-900 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-bg)] via-transparent to-transparent opacity-80" />

        {project.featured && (
          <span className="absolute top-4 left-4 bg-[var(--color-sand-muted)] text-[var(--color-dark-bg)] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
            Featured
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow justify-between gap-4">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white group-hover:text-[var(--color-sand-muted)] transition duration-300">
            {project.name}
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.languages.map((lang, index) => (
            <span
              key={index}
              className="bg-[var(--color-teal-deep)]/30 text-[var(--color-sand-muted)] border border-[var(--color-sand-muted)]/20 text-xs font-medium px-3 py-1 rounded-full"
            >
              {lang}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-3 border-t border-[var(--color-sand-muted)]/15 text-gray-400">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-[var(--color-sand-muted)] transition"
            >
              <FaGithub className="text-sm" /> Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-[var(--color-sand-muted)] transition"
            >
              <FaExternalLinkAlt className="text-xs" /> Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;