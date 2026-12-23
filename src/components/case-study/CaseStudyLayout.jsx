import { useEffect, useRef, useState } from "react";
import { useScrollReveal } from "../../hooks/useScrollReveal.js";
import { SiteFooter } from "../layout/SiteFooter.jsx";
import { PrototypeBar } from "../prototypes/PrototypeBar.jsx";
import { CaseStudyHeader } from "./CaseStudyHeader.jsx";
import { LightboxProvider } from "./Lightbox.jsx";

const SUBNAV_ACTIVE_OFFSET_PX = 140;
const PIN_RELEASE_MS = 4000;

const getSectionHeadings = () =>
  Array.from(
    document.querySelectorAll(".case-study-content :is(h2[id], [data-subnav-item][id])")
  ).filter((heading) => !heading.closest(".case-study-disclaimer"));

const isSubnavHeading = (heading) => heading.dataset.subnav !== "false";

const getSubnavLabel = (heading) =>
  heading.dataset.subnavLabel?.trim() || heading.textContent.trim();

const revealHashTarget = (target) => {
  const revealRoot = target.closest(".scroll-reveal");
  revealRoot?.classList.add("is-revealed", "is-hash-aligned");
};

const useScrollProgress = (progressRef) => {
  useEffect(() => {
    const update = () => {
      const scrollingEl = document.scrollingElement || document.documentElement;
      const scrollable = scrollingEl.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? scrollingEl.scrollTop / scrollable : 1;
      progressRef.current?.style.setProperty(
        "--case-study-scroll-progress",
        String(Math.min(Math.max(progress, 0), 1))
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pageshow", update);
    };
  }, [progressRef]);
};

const useSectionSubnav = () => {
  const [sections, setSections] = useState([]);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const headings = getSectionHeadings();
    const navHeadings = headings.filter(isSubnavHeading);
    const header = document.querySelector(".case-study-header");
    setSections(navHeadings.map((heading) => ({ id: heading.id, label: getSubnavLabel(heading) })));
    if (!headings.length || !header) return;

    const update = () => {
      const headerBottom = header.offsetTop + header.offsetHeight;
      document.body.classList.toggle(
        "is-case-study-subnav-visible",
        window.scrollY > headerBottom - window.innerHeight * 0.18
      );

      const active = headings
        .slice()
        .reverse()
        .find((heading) => heading.getBoundingClientRect().top <= SUBNAV_ACTIVE_OFFSET_PX);
      const activeIndex = headings.indexOf(active ?? headings[0]);
      const activeNav = headings.slice(0, activeIndex + 1).reverse().find(isSubnavHeading);
      setActiveId(activeNav?.id ?? null);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pageshow", update);
    };
  }, []);

  return { sections, activeId };
};

// Lazy media above a deep-linked section loads mid-scroll and pushes it down,
// so keep the target pinned until layout settles or the visitor takes over.
const usePinnedHashTarget = () => {
  useEffect(() => {
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const target = targetId ? document.getElementById(targetId) : null;
    const content = document.querySelector(".case-study-content");
    if (!target || !content || !("ResizeObserver" in window)) return;

    const align = () => {
      revealHashTarget(target);
      target.scrollIntoView({ behavior: "instant", block: "start" });
    };
    const resizeObserver = new ResizeObserver(align);
    const interactions = ["wheel", "touchstart", "keydown", "pointerdown"];

    const release = () => {
      resizeObserver.disconnect();
      window.clearTimeout(releaseTimer);
      window.removeEventListener("scrollend", align);
      window.removeEventListener("load", align);
      interactions.forEach((type) => window.removeEventListener(type, release));
    };

    resizeObserver.observe(content);
    window.addEventListener("scrollend", align);
    window.addEventListener("load", align, { once: true });
    interactions.forEach((type) =>
      window.addEventListener(type, release, { once: true, passive: true })
    );
    const releaseTimer = window.setTimeout(release, PIN_RELEASE_MS);
    align();

    return release;
  }, []);
};

export function CaseStudyLayout({ children }) {
  const progressRef = useRef(null);
  const subnavRef = useRef(null);
  const { sections, activeId } = useSectionSubnav();

  useScrollProgress(progressRef);
  usePinnedHashTarget();
  useScrollReveal();

  useEffect(() => {
    const activeLink = subnavRef.current?.querySelector("a.is-active");
    activeLink?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeId]);

  return (
    <LightboxProvider>
      <div ref={progressRef} className="case-study-scroll-progress" aria-hidden="true">
        <span className="case-study-scroll-progress__bar" />
      </div>
      <CaseStudyHeader />
      {sections.length > 0 && (
        <nav
          ref={subnavRef}
          className="case-study-subnav"
          aria-label="Case study sections"
          onPointerDown={(event) => {
            const link = event.target.closest("a[href^='#']");
            const targetId = link?.getAttribute("href")?.slice(1);
            const target = targetId ? document.getElementById(targetId) : null;
            if (target) revealHashTarget(target);
          }}
        >
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={id === activeId ? "is-active" : undefined}>
              {label}
            </a>
          ))}
        </nav>
      )}
      <main>{children}</main>
      <SiteFooter simple />
      <PrototypeBar />
    </LightboxProvider>
  );
}
