import { useEffect } from "react";
import { ResumeLink } from "../layout/ResumeLink.jsx";
import { SiteLogo } from "../layout/SiteLogo.jsx";
import { ThemeToggle } from "../layout/ThemeToggle.jsx";
import { getNextProject } from "./NextProject.jsx";

// How far to scroll before the header reacts, so small wobbles are ignored.
const REVEAL_AFTER_PX = 60;
const HIDE_AFTER_PX = 8;
// A section jump has finished once scrolling has been still this long.
const JUMP_SETTLED_MS = 150;

/** Hides the header on the way down and brings it back on the way up. */
const useHideOnScroll = () => {
  useEffect(() => {
    // Clamped so the rubber band bounce at either end isn't read as scrolling.
    const getY = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return Math.min(Math.max(window.scrollY, 0), max);
    };
    const getTopZone = () => document.querySelector(".site-header")?.offsetHeight ?? 0;
    const setHidden = (hidden) =>
      document.body.classList.toggle("is-case-study-header-hidden", hidden);

    let lastY = getY();
    // Distance moved since the scroll direction last changed.
    let travel = 0;
    let jumpTimer = null;

    const endJump = () => {
      window.clearTimeout(jumpTimer);
      jumpTimer = null;
    };
    const awaitJumpEnd = () => {
      window.clearTimeout(jumpTimer);
      jumpTimer = window.setTimeout(endJump, JUMP_SETTLED_MS);
    };

    const update = () => {
      const y = getY();
      const delta = y - lastY;
      lastY = y;

      if (jumpTimer !== null) {
        travel = 0;
        awaitJumpEnd();
        return;
      }
      if (y <= getTopZone()) {
        travel = 0;
        setHidden(false);
        return;
      }
      if (delta === 0) return;

      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      if (travel >= HIDE_AFTER_PX) setHidden(true);
      if (travel <= -REVEAL_AFTER_PX) setHidden(false);
    };

    // Jumping to a section shouldn't leave the header covering it.
    const hideOnSectionJump = (event) => {
      if (!event.target.closest(".case-study-subnav a")) return;
      setHidden(true);
      awaitJumpEnd();
    };

    // Scrolling by hand takes over from a jump.
    const inputs = ["wheel", "touchstart"];

    setHidden(lastY > getTopZone());
    window.addEventListener("scroll", update, { passive: true });
    inputs.forEach((type) => window.addEventListener(type, endJump, { passive: true }));
    document.addEventListener("click", hideOnSectionJump);
    return () => {
      window.removeEventListener("scroll", update);
      inputs.forEach((type) => window.removeEventListener(type, endJump));
      document.removeEventListener("click", hideOnSectionJump);
      endJump();
      setHidden(false);
    };
  }, []);
};

export function CaseStudyHeader() {
  const nextProject = getNextProject();
  useHideOnScroll();

  useEffect(() => {
    const setScrolled = () => document.body.classList.toggle("is-scrolled", window.scrollY > 12);
    setScrolled();
    window.addEventListener("scroll", setScrolled, { passive: true });
    return () => window.removeEventListener("scroll", setScrolled);
  }, []);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Case study">
        <SiteLogo href="/#hero" />
        <div className="site-nav__actions">
          <a className="case-study-nav__link" href="/#work">
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
            <span className="case-study-nav__long">Back to work</span>
            <span className="case-study-nav__short">Work</span>
          </a>
          {nextProject && (
            <a
              className="case-study-nav__link"
              href={nextProject.href}
              aria-label={`Next: ${nextProject.shortTitle}. ${nextProject.title}`}
              title={nextProject.title}
            >
              <span>
                <span className="case-study-nav__eyebrow">Next</span>
                <span className="case-study-nav__name">: {nextProject.shortTitle}</span>
              </span>
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          )}
          <ResumeLink className="site-nav__resume-quick" />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
