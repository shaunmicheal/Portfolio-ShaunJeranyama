import { useState, useEffect } from "react";

function SkillBar({ skill }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(skill.percentage);
    }, 150);

    return () => clearTimeout(timer);
  }, [skill.percentage]);

  return (
    <div className="flex flex-col gap-1.5 w-full">
      <div className="flex justify-between items-center text-sm font-semibold">
        <span className="text-gray-200">{skill.name}</span>
        <span className="text-[var(--color-sand-muted)] font-mono">
          {width}%
        </span>
      </div>

      <div className="w-full bg-[var(--color-teal-deep)]/20 rounded-full h-2.5 overflow-hidden p-0.5 border border-[var(--color-sand-muted)]/20">
        <div
          className="bg-[var(--color-sand-muted)] h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(201,183,156,0.35)]"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default SkillBar;
