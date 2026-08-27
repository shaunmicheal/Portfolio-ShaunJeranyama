import {
  HiBriefcase,
  HiAcademicCap,
  HiSparkles,
  HiUserGroup,
} from "react-icons/hi";

function ExperienceCard({ item, index }) {
  const getIcon = (type) => {
    switch (type) {
      case "Education":
        return (
          <HiAcademicCap className="text-[var(--color-sand-muted)] text-xl" />
        );
      case "Project":
        return (
          <HiSparkles className="text-[var(--color-sand-muted)] text-xl" />
        );
      case "Conference":
        return (
          <HiUserGroup className="text-[var(--color-sand-muted)] text-xl" />
        );
      default:
        return (
          <HiBriefcase className="text-[var(--color-sand-muted)] text-xl" />
        );
    }
  };

  const isEven = index % 2 === 0;

  return (
    <div
      className={`relative flex flex-col md:flex-row items-center w-full my-8 ${isEven ? "md:flex-row-reverse" : ""}`}
    >
      <div className="hidden md:block w-1/2" />

      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-dark-bg)] border-2 border-[var(--color-sand-muted)] shadow-[0_0_15px_rgba(201,183,156,0.3)]">
        {getIcon(item.type)}
      </div>

      <div className="ml-12 md:ml-0 w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)]">
        <div className="bg-[var(--color-teal-deep)]/20 border border-[var(--color-sand-muted)]/20 hover:border-[var(--color-sand-muted)] p-6 rounded-2xl shadow-lg transition duration-300 hover:-translate-y-1 group relative backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-bold tracking-wider text-[var(--color-sand-muted)] uppercase bg-[var(--color-sand-muted)]/10 px-3 py-1 rounded-full border border-[var(--color-sand-muted)]/20">
              {item.type || "Experience"}
            </span>
            <span className="text-xs font-medium text-gray-400">
              {item.duration}
            </span>
          </div>

          <h3 className="text-xl font-bold text-white group-hover:text-[var(--color-sand-muted)] transition duration-300">
            {item.title}
          </h3>
          <p className="text-gray-300 font-medium text-sm mt-1">{item.place}</p>

          <p className="text-gray-400 text-sm leading-relaxed mt-3">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ExperienceCard;
