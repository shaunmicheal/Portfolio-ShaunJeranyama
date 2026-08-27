import { HiDownload } from "react-icons/hi";
import AboutPic from "../assets/aboutPic/my pic.jpeg";
import Resume from "../assets/documents/Shaun Jeranyama CV.pdf";

function About() {
  const infoDetails = [
    { label: "Name", value: "Shaun Jeranyama" },
    { label: "Email", value: "shaunjeranyama@gmail.com" },
    { label: "Location", value: "Harare, Zimbabwe" },
    { label: "Education", value: "Uncommon.org Bootcamp" },
  ];

  const stats = [
    { count: "1+", label: "Years Experience" },
    { count: "15+", label: "Projects Completed" },
    { count: "8+", label: "Tech Stack Tools" },
    { count: "100%", label: "Client Commitment" },
  ];

  return (
    <section className="bg-[var(--color-dark-bg)] text-gray-100 min-h-screen px-6 sm:px-10 md:px-16 py-16 md:py-24 flex flex-col gap-16 justify-center">
      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="relative flex items-center justify-center w-full lg:w-1/2">
          <div className="absolute inset-0 bg-[var(--color-sand-muted)]/10 blur-3xl rounded-full pointer-events-none" />

          <div className="relative p-2 bg-gradient-to-b from-[var(--color-sand-muted)]/30 via-transparent to-[var(--color-teal-deep)]/40 rounded-2xl border border-[var(--color-sand-muted)]/20 shadow-2xl">
            <img
              src={AboutPic}
              alt="Shaun Jeranyama"
              className="w-72 sm:w-80 md:w-96 rounded-xl object-cover shadow-lg"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 max-w-xl text-center lg:text-left items-center lg:items-start w-full">
          <div>
            <p className="text-[var(--color-sand-muted)] font-semibold tracking-widest text-sm uppercase">
              ABOUT ME
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mt-1">
              Building Digital Solutions That Make a Difference
            </h2>
          </div>

          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            I'm a full stack developer with a strong focus on backend systems. I
            build fast, scalable and user friendly web applications utilizing
            modern technologies across the PERN and MERN stacks.
          </p>

          <div className="w-full bg-[var(--color-teal-deep)]/30 p-6 rounded-2xl border border-[var(--color-sand-muted)]/20 shadow-inner grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-left backdrop-blur-sm">
            {infoDetails.map((item, index) => (
              <div key={index} className="flex flex-col">
                <span className="text-[var(--color-sand-muted)]/80 text-xs font-semibold uppercase tracking-wider">
                  {item.label}:
                </span>
                <span className="text-gray-100 font-medium truncate">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <a
            href={Resume}
            download="Shaun_Jeranyama_Resume.pdf"
            className="inline-flex items-center gap-2 bg-[var(--color-sand-muted)] hover:bg-[#D8C7AD] text-[var(--color-dark-bg)] font-bold px-7 py-3.5 rounded-full transition duration-300 shadow-lg shadow-[var(--color-sand-muted)]/20 active:scale-95 cursor-pointer mt-2"
          >
            DOWNLOAD RESUME <HiDownload className="text-lg" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-6">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-[var(--color-teal-deep)]/20 border border-[var(--color-sand-muted)]/15 rounded-2xl p-6 text-center hover:border-[var(--color-sand-muted)]/40 hover:-translate-y-1 transition duration-300 shadow-md group"
          >
            <h3 className="text-3xl sm:text-4xl font-black text-[var(--color-sand-muted)] group-hover:scale-105 transition-transform duration-300">
              {stat.count}
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm font-medium mt-2 tracking-wide uppercase">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
