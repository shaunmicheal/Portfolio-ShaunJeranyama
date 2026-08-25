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
        <span className="text-amber-400 font-mono">{width}%</span>
      </div>

      <div className="w-full bg-[#1A1C23] rounded-full h-2.5 overflow-hidden p-0.5 border border-gray-800">
        <div
          className="bg-amber-500 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(245,158,11,0.5)]"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default SkillBar;