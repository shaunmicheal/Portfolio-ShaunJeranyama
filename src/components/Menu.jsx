import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { site } from "../data/content";
import { scrollToTarget } from "../lib/scroll";

const MENU_ITEMS = [
  { label: "Works", to: "/works" },
  { label: "About", hash: "#about" },
  { label: "Skills", hash: "#skills-heading" },
  { label: "Certifications", hash: "#certifications-heading" },
  { label: "Contact", hash: "#contact" },
];

export default function Menu() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const pendingCloseRef = useRef(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);
  const wasOpenRef = useRef(false);

  const close = useCallback(() => setOpen(false), []);
  const openMenu = useCallback(() => setOpen(true), []);

  const onRegionEnter = useCallback(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (pendingCloseRef.current) {
      clearTimeout(pendingCloseRef.current);
      pendingCloseRef.current = null;
    }
    openMenu();
  }, [openMenu]);

  const onRegionLeave = useCallback(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (pendingCloseRef.current) clearTimeout(pendingCloseRef.current);

    pendingCloseRef.current = setTimeout(() => {
      pendingCloseRef.current = null;
      setOpen(false);
    }, 350);
  }, []);

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return undefined;
    }

    wasOpenRef.current = true;

    const onKey = (event) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", onKey);

    const isMobile = window.matchMedia("(max-width: 899px)").matches;
    const previousOverflow = document.body.style.overflow;

    if (isMobile) {
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
    }

    return () => {
      window.removeEventListener("keydown", onKey);
      if (isMobile) document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  useEffect(() => {
    return () => {
      if (pendingCloseRef.current) {
        clearTimeout(pendingCloseRef.current);
      }
    };
  }, []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  const handleAnchor = useCallback(
    (hash) => {
      close();

      if (pathname === "/") {
        scrollToTarget(hash);
      } else {
        navigate({ pathname: "/", hash });
      }
    },
    [pathname, navigate, close]
  );

  const handleTriggerClick = useCallback(() => {
    setOpen((previous) => !previous);
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      data-menu-region
      data-open={open}
      onMouseEnter={onRegionEnter}
      onMouseLeave={onRegionLeave}
      className="fixed right-3 top-3 z-[100] px-2 pt-2 sm:right-6 sm:top-5"
    >
      <button
        type="button"
        onClick={handleTriggerClick}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="menu-links"
        ref={triggerRef}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="menu-trigger label-caps cursor-pointer bg-transparent"
      >
        MENU ::
        <span aria-hidden="true" className="menu-trigger__icon">
          {open ? "×" : "↓"}
        </span>
      </button>

      <div
        id="menu-links"
        inert={!open}
        className={`menu-panel ${open ? "is-open" : "is-closed"}`}
      >
        <div className="menu-panel__top">
          <span className="menu-panel__eyebrow">Navigation</span>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            className="menu-panel__close"
            aria-label="Close navigation"
            tabIndex={open ? 0 : -1}
          >
            <span aria-hidden="true">×</span>
            <span>Close</span>
          </button>
        </div>

        <ul className="menu-panel__list">
          {MENU_ITEMS.map((item, index) => {
            const isRoute = Boolean(item.to);

            return (
              <li key={item.label} className="menu-panel__item">
                <span className="menu-panel__number" aria-hidden="true">
                  0{index + 1}
                </span>

                {isRoute ? (
                  <Link
                    to={item.to}
                    onClick={close}
                    className="menu-link"
                    tabIndex={open ? 0 : -1}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="menu-link menu-link__button"
                    onClick={() => handleAnchor(item.hash)}
                    tabIndex={open ? 0 : -1}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <div className="menu-panel__social">
          <a
            href={site.socials.github}
            target="_blank"
            rel="noreferrer"
            className="text-link label-caps"
            tabIndex={open ? 0 : -1}
          >
            GitHub ↗
          </a>

          <a
            href={site.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-link label-caps"
            tabIndex={open ? 0 : -1}
          >
            LinkedIn ↗
          </a>

          <a
            href={`mailto:${site.email}`}
            className="text-link label-caps menu-panel__email"
            tabIndex={open ? 0 : -1}
          >
            {site.email}
          </a>
        </div>
      </div>
    </nav>
  );
}
