import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "HOME" },
    { to: "/about", label: "ABOUT" },
    { to: "/certificates", label: "CERTIFICATES" },
    { to: "/experience", label: "EXPERIENCE" },
    { to: "/projects", label: "PROJECTS" },
    { to: "/skills", label: "SKILLS" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 px-6 sm:px-10 md:px-16 py-5 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--color-dark-bg)]/90 backdrop-blur-md border-b border-[var(--color-sand-muted)]/15 shadow-md shadow-black/40"
          : "bg-[var(--color-dark-bg)]"
      }`}
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <NavLink
          to="/"
          className="font-black text-xl tracking-widest text-white flex items-center gap-1.5"
        >
          <span className="text-[var(--color-sand-muted)]">SHAUN</span>
        </NavLink>

        <ul className="hidden md:flex items-center gap-7 text-xs font-bold tracking-wider">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `transition-colors duration-200 py-1 ${
                    isActive
                      ? "text-[var(--color-sand-muted)] border-b-2 border-[var(--color-sand-muted)]"
                      : "text-gray-300 hover:text-[var(--color-sand-muted)]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <NavLink
            to="/contact"
            className="border border-[var(--color-sand-muted)] text-[var(--color-sand-muted)] hover:bg-[var(--color-sand-muted)] hover:text-[var(--color-dark-bg)] font-bold text-xs px-5 py-2 rounded-full transition duration-300 tracking-wider"
          >
            LET&apos;S TALK
          </NavLink>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="md:hidden text-2xl text-gray-200 hover:text-[var(--color-sand-muted)] p-2 rounded-lg bg-[var(--color-teal-deep)]/30 border border-[var(--color-sand-muted)]/20"
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-4 pb-6 pt-4 border-t border-[var(--color-sand-muted)]/15 rounded-b-2xl bg-[var(--color-dark-bg)] shadow-2xl">
          <ul className="flex flex-col gap-4 text-sm font-semibold tracking-wider">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-6 py-2 transition-colors ${
                      isActive
                        ? "text-[var(--color-sand-muted)] bg-[var(--color-teal-deep)]/40 border-l-4 border-[var(--color-sand-muted)]"
                        : "text-gray-300 hover:text-[var(--color-sand-muted)]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2 px-6">
              <NavLink
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="block text-center w-full bg-[var(--color-sand-muted)] text-[var(--color-dark-bg)] font-bold py-3 rounded-full hover:bg-[#D8C7AD] transition"
              >
                LET&apos;S TALK
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
