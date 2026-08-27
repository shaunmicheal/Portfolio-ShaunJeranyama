import ExperienceCard from "./ExperienceCard";
import experience from "./ExperienceData";

function Experience() {
  return (
    <section className="bg-[var(--color-dark-bg)] px-6 sm:px-10 md:px-16 pt-6 md:pt-10 pb-16 min-h-screen relative overflow-hidden">
      <div className="text-center mb-8 relative z-10">
        <p className="text-[var(--color-sand-muted)] font-semibold tracking-widest text-xs sm:text-sm uppercase">
          MY JOURNEY
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-1">
          Experience & Education
        </h2>
      </div>
      <div className="relative max-w-5xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[var(--color-sand-muted)] via-[var(--color-teal-deep)] to-[var(--color-sand-muted)]/20 -translate-x-1/2 z-0" />

        <div className="flex flex-col">
          {experience.map((item, index) => (
            <ExperienceCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
