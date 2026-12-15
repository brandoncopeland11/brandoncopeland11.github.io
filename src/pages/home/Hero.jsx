import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../hooks/useMediaQuery.js";
import { StoryLink } from "../../components/story/Story.jsx";
import { useHeroLayout } from "../../components/layout/HeroLayoutPicker.jsx";
import { profile } from "../../data/profile.js";

const HERO_INTRO_REVEAL_DELAY_MS = 140;
const HERO_INTRO_FALLBACK_MS = 1100;
const rootEl = document.documentElement;

const useHeroIntro = (overlapCopyRef, waveRef) => {
  useEffect(() => {
    const overlapCopyEl = overlapCopyRef.current;
    const waveEl = waveRef.current;
    if (!overlapCopyEl || rootEl.dataset.heroLayout !== "overlap") return;
    if (!rootEl.classList.contains("is-hero-intro-pending")) return;

    let introTimeoutId = null;
    let fallbackId = null;
    let frameId = null;
    let readyObserver = null;

    const playWave = () => {
      if (!waveEl || prefersReducedMotion()) return;
      waveEl.classList.remove("is-waving");
      void waveEl.offsetWidth;
      waveEl.classList.add("is-waving");
    };

    const finishIntro = () => {
      if (rootEl.dataset.heroIntroComplete === "true") return;
      window.clearTimeout(introTimeoutId);
      window.clearTimeout(fallbackId);
      rootEl.dataset.heroIntroComplete = "true";
      rootEl.classList.remove("is-hero-intro-pending", "is-hero-intro-revealed");
      playWave();
    };

    const onIntroEnd = (event) => {
      if (event.target !== overlapCopyEl || event.propertyName !== "opacity") return;
      finishIntro();
    };

    const revealHeroTitle = () => {
      if (prefersReducedMotion()) {
        finishIntro();
        return;
      }
      rootEl.classList.add("is-hero-intro-revealed");
      overlapCopyEl.addEventListener("transitionend", onIntroEnd);
      fallbackId = window.setTimeout(finishIntro, HERO_INTRO_FALLBACK_MS);
    };

    const startIntro = () => {
      frameId = window.requestAnimationFrame(() => {
        frameId = window.requestAnimationFrame(() => {
          introTimeoutId = window.setTimeout(revealHeroTitle, HERO_INTRO_REVEAL_DELAY_MS);
        });
      });
    };

    if (rootEl.classList.contains("is-ready")) {
      startIntro();
    } else {
      readyObserver = new MutationObserver(() => {
        if (!rootEl.classList.contains("is-ready")) return;
        readyObserver.disconnect();
        startIntro();
      });
      readyObserver.observe(rootEl, { attributes: true, attributeFilter: ["class"] });
    }

    return () => {
      readyObserver?.disconnect();
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(introTimeoutId);
      window.clearTimeout(fallbackId);
      overlapCopyEl.removeEventListener("transitionend", onIntroEnd);
    };
  }, [overlapCopyRef, waveRef]);
};

export function Hero() {
  const sectionRef = useRef(null);
  const overlapCopyRef = useRef(null);
  const waveRef = useRef(null);

  const layout = useHeroLayout();
  const isNameFirst = layout === "name";
  const hasEyebrow = layout === "left" || layout === "split";

  useHeroIntro(overlapCopyRef, waveRef);

  const handlePointerMove = (event) => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    const bounds = section.getBoundingClientRect();
    section.style.setProperty("--hero-mouse-x", `${event.clientX - bounds.left - bounds.width / 2}px`);
    section.style.setProperty("--hero-mouse-y", `${event.clientY - bounds.top - bounds.height / 2}px`);
  };

  const handlePointerLeave = () => {
    sectionRef.current.style.setProperty("--hero-mouse-x", "0px");
    sectionRef.current.style.setProperty("--hero-mouse-y", "0px");
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="section section--hero"
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-glow" aria-hidden="true">
        <span className="hero-glow__blob hero-glow__blob--one" />
        <span className="hero-glow__blob hero-glow__blob--two" />
        <span className="hero-glow__blob hero-glow__blob--three" />
        <span className="hero-glow__grain" />
      </div>
      <div className="container hero">
        <div className="hero-content hero-content--classic">
          <p className="hero-caption">
            Hi{" "}
            <span className="hero-caption__wave" role="img" aria-label="waving hand">
              👋
            </span>{" "}
            I'm Brandon, a product designer with 12 years of experience.
          </p>
          {hasEyebrow && (
            <p className="hero-eyebrow">
              {profile.navTitle}
              <span className="hero-eyebrow__dot" aria-hidden="true" />
              {profile.status}
            </p>
          )}
          <h2 id="hero-heading" className="hero-one-liner">
            <span className="hero-copy hero-copy--classic">
              Crafting polished, intuitive interfaces with care and precision.
            </span>
            <span ref={overlapCopyRef} className="hero-copy hero-copy--overlap">
              {isNameFirst ? (
                <>
                  <span className="hero-name">
                    <span>Brandon</span> <span>Copeland</span>
                  </span>{" "}
                  <span className="hero-name-line">
                    is a lead product designer at Flipp driving business impact through design craft and
                    execution, open to remote roles in Ontario.
                  </span>
                </>
              ) : (
                <>
                  <span className="hero-line">
                    <span ref={waveRef} className="hero-emoji hero-emoji--wave" role="img" aria-label="waving hand">
                      👋
                    </span>{" "}
                    I'm Brandon, a product designer{" "}
                  </span>
                  <span className="hero-line">driving business impact through </span>
                  <span className="hero-line">design craft and execution.</span>
                </>
              )}
            </span>
          </h2>
          <p className="hero-lede">
            <span className="hero-lede__line">
              12 years of experience guiding products through ambiguity by partnering with product and
              engineering{" "}
            </span>
            <span className="hero-lede__line">
              to influence strategy using UX research, scalable design systems, and rapid AI prototyping.
            </span>
          </p>
          <div className="hero-actions">
            <StoryLink className="hero-actions__primary hero-story-cta">
              <span className="hero-story-cta__avatar" aria-hidden="true">
                <img src="/assets/profilepic.jpeg" alt="" width="28" height="28" decoding="async" />
              </span>
              <span className="hero-story-cta__label">Get to know me</span>
              <span className="hero-story-cta__badge">
                <span className="material-symbols-rounded hero-story-cta__icon" aria-hidden="true">
                  play_arrow
                </span>
                <span aria-hidden="true">2 min</span>
                <span className="sr-only">in 2 minutes</span>
              </span>
            </StoryLink>
            <a className="hero-actions__secondary" href="#contact">
              Get in touch
              {isNameFirst && (
                <span className="material-symbols-outlined hero-actions__arrow" aria-hidden="true">
                  arrow_downward
                </span>
              )}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
