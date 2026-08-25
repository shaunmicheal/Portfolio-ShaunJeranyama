import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaTwitter,
  FaInstagram,
  FaFacebook,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0B0C10] border-t border-gray-800/80 text-gray-400 pt-12 pb-8 px-6 sm:px-10 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-gray-800/60">
          <div className="md:col-span-5 flex flex-col justify-between space-y-4">
            <div>
              <h2 className="text-2xl font-extrabold text-white tracking-wider">
                SHAUN
              </h2>
              <p className="text-sm text-gray-400 mt-3 leading-relaxed max-w-sm">
                Passionate about building modern, responsive, and user friendly
                web applications. Always learning. Always creating.
              </p>
            </div>

            <a
              href="mailto:shaunjeranyama@gmail.com"
              className="inline-flex items-center gap-2 text-xs font-semibold text-amber-500 hover:text-amber-400 transition"
            >
              <FaEnvelope /> shaunjeranyama@gmail.com
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="text-white text-sm font-bold tracking-wider uppercase mb-1">
              Quick Links
            </h3>
            <a
              href="mailto:shaunjeranyama@gmail.com"
              className="flex items-center gap-2 text-sm hover:text-amber-400 transition w-fit"
            >
              <FaEnvelope className="text-amber-500" /> Email
            </a>
            <a
              href="https://www.linkedin.com/in/shaun-takunda-jeranyama-1b07042a6"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm hover:text-amber-400 transition w-fit"
            >
              <FaLinkedin className="text-amber-500" /> LinkedIn
            </a>
            <a
              href="https://github.com/shaunmicheal"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm hover:text-amber-400 transition w-fit"
            >
              <FaGithub className="text-amber-500" /> GitHub
            </a>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="text-white text-sm font-bold tracking-wider uppercase mb-1">
              Social Connect
            </h3>
            <div className="flex flex-wrap gap-3 mt-1">
              <a
                href="https://github.com/shaunmicheal"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl bg-[#12131A] border border-gray-800 flex items-center justify-center text-gray-300 hover:text-amber-400 hover:border-amber-500/40 hover:-translate-y-1 transition duration-300"
              >
                <FaGithub className="text-lg" />
              </a>
              <a
                href="https://www.linkedin.com/in/shaun-takunda-jeranyama-1b07042a6"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-[#12131A] border border-gray-800 flex items-center justify-center text-gray-300 hover:text-amber-400 hover:border-amber-500/40 hover:-translate-y-1 transition duration-300"
              >
                <FaLinkedin className="text-lg" />
              </a>
              <a
                href="https://twitter.com/YOUR-TWITTER"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 rounded-xl bg-[#12131A] border border-gray-800 flex items-center justify-center text-gray-300 hover:text-amber-400 hover:border-amber-500/40 hover:-translate-y-1 transition duration-300"
              >
                <FaTwitter className="text-lg" />
              </a>
              <a
                href="https://www.instagram.com/shaunchimaz?utm_source=qr&igsh=MXNoMWkwdGI5ZHZ4dQ=="
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-[#12131A] border border-gray-800 flex items-center justify-center text-gray-300 hover:text-amber-400 hover:border-amber-500/40 hover:-translate-y-1 transition duration-300"
              >
                <FaInstagram className="text-lg" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=100065155573077&mibextid=rS40aB7S9Ucbxw6v"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-[#12131A] border border-gray-800 flex items-center justify-center text-gray-300 hover:text-amber-400 hover:border-amber-500/40 hover:-translate-y-1 transition duration-300"
              >
                <FaFacebook className="text-lg" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-gray-500">
          <p>© 2026 Shaun Takunda Jeranyama. All Rights Reserved.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-amber-400 transition group cursor-pointer"
          >
            <span>Back to top</span>
            <div className="w-7 h-7 rounded-full bg-[#12131A] border border-gray-800 flex items-center justify-center group-hover:border-amber-500/40 group-hover:-translate-y-0.5 transition">
              <FaArrowUp className="text-xs text-amber-500" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
