import ProjectCard from "./ProjectCard";
import projects from "./ProjectsData";

function Projects() {
  return (
    <section className="bg-[var(--color-dark-bg)] px-6 sm:px-10 md:px-16 pt-6 md:pt-10 pb-16 min-h-screen">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-1">
          Projects
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
