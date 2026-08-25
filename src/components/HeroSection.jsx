import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import MyPic from "../assets/homePics/heroPic.png";
import Resume from "../assets/documents/Shaun Jeranyama CV.pdf";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B0C10] text-gray-100 min-h-[calc(100vh-80px)] flex items-center justify-between px-6 sm:px-10 md:px-16 py-12 md:py-20">
      <div className="max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12 z-10">
        <div className="flex flex-col gap-6 max-w-xl text-center md:text-left items-center md:items-start w-full">
          <div className="space-y-1">
            <p className="text-amber-500 font-semibold tracking-wider text-sm uppercase">
              Hello, I&apos;m
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight">
              Shaun <span className="text-amber-500/90">Jeranyama</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-100 font-medium pt-1">
              Full Stack Engineer
            </p>
          </div>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-lg">
            I build high-performing digital solutions, robust REST APIs, and
            scalable web application architectures using modern technologies.
          </p>

          <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start w-full pt-2">
            <a
              href={Resume}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto text-center bg-amber-500 hover:bg-amber-400 text-black font-bold px-7 py-3.5 rounded-full transition duration-300 shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              HIRE ME <HiArrowRight />
            </a>
            <Link
              to="/projects"
              className="w-full sm:w-auto text-center border border-gray-700 hover:border-amber-500 text-gray-200 hover:text-amber-400 font-semibold px-7 py-3.5 rounded-full transition duration-300 bg-gray-900/40 active:scale-95 cursor-pointer"
            >
              VIEW MY WORK
            </Link>
          </div>
          <div className="pt-6 border-t border-gray-800/80 w-full flex flex-col items-center md:items-start gap-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-gray-400 bg-gray-900/80 px-3.5 py-1.5 rounded-full border border-gray-800 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              AVAILABLE FOR FREELANCE & FULL-TIME
            </div>

            <div className="flex items-center gap-6 text-gray-400 pt-1">
              <a
                href="https://github.com/shaunmicheal"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-amber-400 text-2xl transition transform hover:scale-110"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/shaun-takunda-jeranyama-1b07042a6"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-amber-400 text-2xl transition transform hover:scale-110"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:shaunjera@gmail.com"
                aria-label="Email"
                className="hover:text-amber-400 text-2xl transition transform hover:scale-110"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>
        <div className="relative flex items-center justify-center w-full md:w-auto my-6 md:my-0">
          <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[420px] md:h-[420px] rounded-full border-2 border-amber-500/30 shadow-[0_0_50px_rgba(245,158,11,0.15)] animate-pulse pointer-events-none" />

          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-2 border-amber-500/30 shadow-2xl z-10 flex items-center justify-center bg-[#0d0d12]">
            <img
              src={MyPic}
              alt="Shaun Jeranyama"
              className="w-full h-full object-cover object-top p-1"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
