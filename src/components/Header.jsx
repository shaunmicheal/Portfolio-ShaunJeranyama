import { Link, useLocation } from "react-router-dom";
import { site } from "../data/content";
import Menu from "./Menu";

function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  // On the homepage the mark is an in-page anchor; on other routes it must
  // navigate home first, otherwise "#top" resolves to nothing.
  const markClass =
    "text-xl font-extrabold leading-none tracking-tight";

  return (
    <header className="blend-difference fixed inset-x-0 top-0 z-[90] flex items-start justify-between px-5 pt-5 sm:px-8 sm:pt-6">
      {isHome ? (
        <a href="#top" className={markClass} aria-label={`${site.fullName} — back to top`}>
          {site.headerMark}
        </a>
      ) : (
        <Link to="/" className={markClass} aria-label={`${site.fullName} — back to top`}>
          {site.headerMark}
        </Link>
      )}
      <Menu />
    </header>
  );
}

export default Header;
