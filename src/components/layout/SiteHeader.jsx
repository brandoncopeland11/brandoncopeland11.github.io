import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useKit } from "../../app/kit.js";
import { useMediaQuery } from "../../hooks/useMediaQuery.js";
import { SiteLogo } from "./SiteLogo.jsx";
import { ThemeToggle } from "./ThemeToggle.jsx";

const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];
const LOCK_RELEASE_MS = 1000;

const resolveSectionFromScroll = () => {
  const sections = NAV_LINKS.map(({ id }) => document.getElementById(id)).filter(Boolean);
  if (!sections.length) return "hero";

  const activationLine = window.innerHeight * 0.38;
  const activeSection =
    sections
      .slice()
      .reverse()
      .find((section) => section.getBoundingClientRect().top <= activationLine) ?? sections[0];

  return activeSection.id;
};

export function SiteHeader({ isHome = false }) {
  const hrefPrefix = isHome ? "" : "/";
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const kit = useKit();
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState(isHome ? "" : "work");
  const [indicator, setIndicator] = useState(null);
  const navRef = useRef(null);
  const trackRef = useRef(null);
  const linkRefs = useRef({});
  const lockedIdRef = useRef(null);
  const lockTimerRef = useRef(null);

  useEffect(() => {
    const setScrolled = () => document.body.classList.toggle("is-scrolled", window.scrollY > 12);
    setScrolled();
    window.addEventListener("scroll", setScrolled, { passive: true });
    return () => window.removeEventListener("scroll", setScrolled);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-nav-open", isOpen);
  }, [isOpen]);

  useEffect(() => {
    if (isDesktop) setIsOpen(false);
  }, [isDesktop]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const onClick = (event) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isHome || !isDesktop) return;

    let scrollRaf = null;
    const update = () => {
      if (!lockedIdRef.current) setActiveId(resolveSectionFromScroll());
    };
    const scheduleUpdate = () => {
      if (scrollRaf !== null) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = null;
        update();
      });
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("scrollend", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("pageshow", update);
    return () => {
      window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("scrollend", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pageshow", update);
    };
  }, [isHome, isDesktop]);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const link = linkRefs.current[activeId];
      if (!isDesktop || !track || !link) {
        setIndicator(null);
        return;
      }

      const trackRect = track.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      setIndicator({
        left: linkRect.left - trackRect.left,
        top: linkRect.top - trackRect.top,
        width: linkRect.width,
        height: linkRect.height,
      });
    };

    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    document.fonts?.addEventListener("loadingdone", measure);
    return () => {
      window.removeEventListener("resize", measure);
      document.fonts?.removeEventListener("loadingdone", measure);
    };
  }, [activeId, isDesktop, kit]);

  useEffect(() => () => window.clearTimeout(lockTimerRef.current), []);

  const handleLinkClick = (id) => {
    lockedIdRef.current = id;
    window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      lockedIdRef.current = null;
    }, LOCK_RELEASE_MS);
    setActiveId(id);
    setIsOpen(false);
  };

  return (
    <header className="site-header" id={isHome ? "top" : undefined}>
      <nav ref={navRef} className={`site-nav${isOpen ? " is-open" : ""}`} aria-label="Primary">
        <SiteLogo href={`${hrefPrefix}#hero`} />
        <div
          className="site-nav__menu"
          id="site-nav-menu"
          aria-hidden={!isDesktop && !isOpen ? "true" : undefined}
        >
          <div className="site-nav__track" ref={trackRef}>
            <span
              className="site-nav__indicator"
              aria-hidden="true"
              style={
                indicator
                  ? {
                      left: `${indicator.left}px`,
                      width: `${indicator.width}px`,
                      "--nav-indicator-top": `${indicator.top}px`,
                      "--nav-indicator-height": `${indicator.height}px`,
                      opacity: 1,
                    }
                  : { opacity: 0 }
              }
            />
            <ul className="site-nav__list" id="site-nav-list">
              {NAV_LINKS.map(({ id, label }) => (
                <li key={id}>
                  <a
                    ref={(el) => {
                      linkRefs.current[id] = el;
                    }}
                    href={`${hrefPrefix}#${id}`}
                    className={activeId === id ? "is-active" : undefined}
                    aria-current={activeId === id ? "page" : undefined}
                    onClick={() => handleLinkClick(id)}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="site-nav__menu-footer">
            <ThemeToggle variant="menu" />
          </div>
        </div>
        <div className="site-nav__actions">
          <button
            className="nav-toggle"
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="site-nav-menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
