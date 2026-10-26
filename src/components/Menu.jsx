import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { site } from "../data/content";
import { scrollToTarget } from "../lib/scroll";

/**
 * Hover/touch-triggered menu region anchored to the top-right.
 *
 * Idle: shows only "MENU ::".
 * Pointer enters: reveals navigation links in place (no layout shift,
 * no full-screen overlay, no route change).
 * Pointer leaves the entire region: collapses back to "MENU ::".
 * Touch: tap toggles expanded state; tap again closes.
 * Escape: closes when expanded.
 * Keyboard: trigger is focusable with visible focus styles.
 */

const MENU_ITEMS = [
  { label: "Works", to: "/works" },
  { label: "About", hash: "#about" },
  { label: "Skills", hash: "#skills" },
  { label: "Contact", hash: "#contact" },
];

export default function Menu() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const pendingCloseRef = useRef(null);

  const close = useCallback(() => setOpen(false), []);
  const openMenu = useCallback(() => setOpen(true), []);

  // Open on pointer entry; cancel any pending close on re-enter.
  const onRegionEnter = useCallback(() => {
    if (pendingCloseRef.current) {
      cancelAnimationFrame(pendingCloseRef.current);
      pendingCloseRef.current = null;
    }
    openMenu();
  }, [openMenu]);

  // Collapse on pointer leave; the requestAnimationFrame is cancelable.
  const onRegionLeave = useCallback(() => {
    if (pendingCloseRef.current) cancelAnimationFrame(pendingCloseRef.current);
    pendingCloseRef.current = requestAnimationFrame(() => {
      pendingCloseRef.current = null;
      setOpen(false);
    });
  }, []);

  // Escape closes the expanded menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Cancel pending close on unmount.
  useEffect(() => {
    return () => {
      if (pendingCloseRef.current) cancelAnimationFrame(pendingCloseRef.current);
    };
  }, []);

  // Anchor links (About / Skills / Contact): scroll on the homepage,
  // otherwise navigate to "/" with the section hash and scroll after load.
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

  // Trigger toggles open/closed for every input mode (click, tap, Enter, Space).
  const handleTriggerClick = useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      data-menu-region
      onMouseEnter={onRegionEnter}
      onMouseLeave={onRegionLeave}
      className="fixed top-0 right-0 z-[100] px-5 pt-5 sm:px-8 sm:pt-6"
    >
      {/* Compact trigger — always visible */}
      <button
        type="button"
        onClick={handleTriggerClick}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="menu-links"
        className="label-caps cursor-pointer bg-transparent text-inherit"
        tabIndex={0}
      >
        MENU ::{" "}
        <span aria-hidden="true" style={{ transition: "transform 0.3s ease" }}>
          {open ? "▲" : "▼"}
        </span>
      </button>

      {/* Expanded links — revealed on hover / touch toggle */}
      <ul
        id="menu-links"
        role="menu"
        aria-hidden={!open}
        data-menu-list
        className={`absolute top-full right-0 mt-1 ${open ? "flex" : "hidden"} flex-col gap-1 w-fit`}
      >
        {MENU_ITEMS.map((item, i) => {
          const isRoute = !!item.to;
          return (
            <li key={item.label} role="none" data-menu-item>
              <span className="flex items-baseline gap-4">
                <span className="text-xs font-medium tracking-[0.2em] text-black/40">
                  0{i + 1}
                </span>
                {isRoute ? (
                  <Link
                    to={item.to}
                    role="menuitem"
                    onClick={close}
                    className="menu-link block text-left"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    role="menuitem"
                    className="menu-link block cursor-pointer bg-transparent p-0 text-left"
                    onClick={() => handleAnchor(item.hash)}
                  >
                    {item.label}
                  </button>
                )}
              </span>
            </li>
          );
        })}
      </ul>

      {/* Social + contact links (compact, secondary) */}
      <div
        data-menu-social
        className={`mt-4 ${open ? "flex" : "hidden"} flex-col gap-2 text-sm`}
      >
        <a
          href={site.socials.github}
          target="_blank"
          rel="noreferrer"
          className="text-link label-caps"
        >
          GitHub ↗
        </a>
        <a
          href={site.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-link label-caps"
        >
          LinkedIn ↗
        </a>
        <a
          href={`mailto:${site.email}`}
          className="text-link label-caps"
        >
          {site.email}
        </a>
      </div>
    </nav>
  );
}
