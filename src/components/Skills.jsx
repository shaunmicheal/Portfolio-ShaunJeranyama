import SkillBar from "./SkillBar";
import { skillBarsData, techGridData } from "./SkillsData";

function Skills() {
  return (
    <section className="bg-[var(--color-dark-bg)] px-6 sm:px-10 md:px-16 pt-6 md:pt-10 pb-16 min-h-screen">
      <div className="text-center mb-12">
        <p className="text-[var(--color-sand-muted)] font-bold tracking-widest text-xs sm:text-sm uppercase">
          MY EXPERTISE
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-4xl font-extrabold text-white tracking-tight mt-1">
          Skills & Technologies
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 bg-[var(--color-dark-bg)] border border-[var(--color-sand-muted)]/15 rounded-2xl p-6 sm:p-8 flex flex-col gap-5 shadow-lg">
          <h3 className="text-xl font-bold text-white mb-2 pb-3 border-b border-[var(--color-sand-muted)]/15">
            Proficiency Levels
          </h3>
          {skillBarsData.map((skill) => (
            <SkillBar key={skill.id} skill={skill} />
          ))}
        </div>

        <div className="lg:col-span-7 bg-[var(--color-dark-bg)] border border-[var(--color-sand-muted)]/15 rounded-2xl p-6 sm:p-8 shadow-lg">
          <h3 className="text-xl font-bold text-white mb-6 pb-3 border-b border-[var(--color-sand-muted)]/15">
            Core Stack & Tools
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {techGridData.map((tech) => {
              const IconComponent = tech.icon;
              return (
                <div
                  key={tech.id}
                  className="bg-[var(--color-teal-deep)]/10 border border-[var(--color-sand-muted)]/15 hover:border-[var(--color-sand-muted)]/50 rounded-xl p-4 flex flex-col items-center justify-center gap-2 group transition duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <IconComponent
                    className="text-3xl transition transform group-hover:scale-110"
                    style={{ color: tech.color }}
                  />
                  <span className="text-xs font-semibold text-gray-300 group-hover:text-[var(--color-sand-muted)] transition">
                    {tech.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
