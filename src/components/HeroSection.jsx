import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import MyPic from "../assets/homePics/heroPic.png";
import Resume from "../assets/documents/Shaun Jeranyama CV.pdf";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-dark-bg)] text-gray-100 min-h-[calc(100vh-80px)] flex items-center justify-between px-6 sm:px-10 md:px-16 py-12 md:py-20">
      <div className="max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12 z-10">
        <div className="flex flex-col gap-6 max-w-xl text-center md:text-left items-center md:items-start w-full">
          <div className="space-y-1">
            <p className="text-[var(--color-sand-muted)] font-semibold tracking-wider text-sm uppercase">
              Hello, I&apos;m
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight">
              Shaun{" "}
              <span className="text-[var(--color-sand-muted)]">Jeranyama</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-100 font-medium pt-1">
              Full Stack Engineer
            </p>
          </div>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-lg">
            I build high performing digital solutions, robust REST APIs, and
            scalable web application architectures using modern technologies.
          </p>

          <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start w-full pt-2">
            <a
              href={Resume}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto text-center bg-[var(--color-sand-muted)] hover:bg-[#D8C7AD] text-[var(--color-dark-bg)] font-bold px-7 py-3.5 rounded-full transition duration-300 shadow-lg shadow-[var(--color-sand-muted)]/20 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              HIRE ME <HiArrowRight />
            </a>
            <Link
              to="/projects"
              className="w-full sm:w-auto text-center border border-[var(--color-sand-muted)]/30 hover:border-[var(--color-sand-muted)] text-gray-200 hover:text-[var(--color-sand-muted)] font-semibold px-7 py-3.5 rounded-full transition duration-300 bg-[var(--color-teal-deep)]/20 active:scale-95 cursor-pointer backdrop-blur-sm"
            >
              VIEW MY WORK
            </Link>
          </div>

          <div className="pt-6 border-t border-[var(--color-sand-muted)]/15 w-full flex flex-col items-center md:items-start gap-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-gray-300 bg-[var(--color-teal-deep)]/30 px-3.5 py-1.5 rounded-full border border-[var(--color-sand-muted)]/20 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              AVAILABLE FOR FREELANCE & FULL-TIME
            </div>

            <div className="flex items-center gap-6 text-gray-400 pt-1">
              <a
                href="https://github.com/shaunmicheal"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-[var(--color-sand-muted)] text-2xl transition transform hover:scale-110"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/shaun-takunda-jeranyama-1b07042a6"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-[var(--color-sand-muted)] text-2xl transition transform hover:scale-110"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:shaunjera@gmail.com"
                aria-label="Email"
                className="hover:text-[var(--color-sand-muted)] text-2xl transition transform hover:scale-110"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center w-full md:w-auto my-6 md:my-0">
          <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[420px] md:h-[420px] rounded-full border-2 border-[var(--color-sand-muted)]/30 shadow-[0_0_50px_rgba(201,183,156,0.15)] animate-pulse pointer-events-none" />

          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-2 border-[var(--color-sand-muted)]/30 shadow-2xl z-10 flex items-center justify-center bg-[var(--color-teal-deep)]/30 backdrop-blur-sm">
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
