import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function ProjectCard({ project }) {
  return (
    <div className="bg-[#12131A] border border-gray-800/80 rounded-2xl overflow-hidden flex flex-col hover:border-amber-500/40 hover:-translate-y-2 transition duration-300 group shadow-lg">
      <div className="relative w-full h-56 bg-zinc-900 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12131A] via-transparent to-transparent opacity-80" />

        {project.featured && (
          <span className="absolute top-4 left-4 bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
            Featured
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow justify-between gap-4">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition duration-300">
            {project.name}
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {project.languages.map((lang, index) => (
            <span
              key={index}
              className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-medium px-3 py-1 rounded-full"
            >
              {lang}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 pt-3 border-t border-gray-800/80 text-gray-400">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-amber-400 transition"
            >
              <FaGithub className="text-sm" /> Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-amber-400 transition"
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
