import { useEffect } from "react";
import { ResumeLink } from "../layout/ResumeLink.jsx";
import { SiteLogo } from "../layout/SiteLogo.jsx";
import { ThemeToggle } from "../layout/ThemeToggle.jsx";
import { getNextProject } from "./NextProject.jsx";

export function CaseStudyHeader() {
  const nextProject = getNextProject();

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
              aria-label={`Next project: ${nextProject.title}`}
            >
              <span>
                Next<span className="case-study-nav__long"> project</span>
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
