import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiTailwindcss,
  SiPostgresql,
  SiPrisma,
  SiHtml5,
  SiGit,
  SiFigma,
  SiDjango,
} from "react-icons/si";
import { FaPalette, FaCss3Alt } from "react-icons/fa";

export const skillBarsData = [
  { id: 1, name: "JavaScript / TypeScript", percentage: 85 },
  { id: 2, name: "React / Frontend", percentage: 80 },
  { id: 3, name: "Express / Prisma ORM", percentage: 82 },
  { id: 4, name: "PostgreSQL / Databases", percentage: 75 },
  { id: 5, name: "HTML5 / CSS3 / Tailwind", percentage: 90 },
  { id: 6, name: "Python / Logic Development", percentage: 70 },
];

export const techGridData = [
  { id: 1, name: "React", icon: SiReact, color: "#61DAFB" },
  { id: 2, name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { id: 3, name: "Express", icon: SiExpress, color: "#FFFFFF" },
  { id: 4, name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { id: 5, name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { id: 6, name: "Python", icon: SiPython, color: "#3776AB" },
  { id: 7, name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { id: 8, name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { id: 9, name: "Prisma", icon: SiPrisma, color: "#2D3748" },
  { id: 10, name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { id: 11, name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { id: 12, name: "Git", icon: SiGit, color: "#F05032" },
  { id: 13, name: "Figma", icon: SiFigma, color: "#F24E1E" },
  { id: 14, name: "Canva", icon: FaPalette, color: "#00C4CC" },
  { id: 15, name: "Django", icon: SiDjango, color: "#092E20" },
];
