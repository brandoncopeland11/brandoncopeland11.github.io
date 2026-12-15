import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../hooks/useMediaQuery.js";
import { StoryLink } from "../../components/story/Story.jsx";

const HERO_INTRO_REVEAL_DELAY_MS = 140;
const HERO_INTRO_FALLBACK_MS = 1100;
const rootEl = document.documentElement;

const useHeroIntro = (titleRef) => {
  useEffect(() => {
    const titleEl = titleRef.current;
    if (!titleEl || !rootEl.classList.contains("is-hero-intro-pending")) return;

    let introTimeoutId = null;
    let fallbackId = null;
    let frameId = null;
    let readyObserver = null;

    const finishIntro = () => {
      window.clearTimeout(introTimeoutId);
      window.clearTimeout(fallbackId);
      rootEl.classList.remove("is-hero-intro-pending", "is-hero-intro-revealed");
    };

    const onIntroEnd = (event) => {
      if (event.target !== titleEl || event.propertyName !== "opacity") return;
      finishIntro();
    };

    const revealHero = () => {
      if (prefersReducedMotion()) {
        finishIntro();
        return;
      }
      rootEl.classList.add("is-hero-intro-revealed");
      titleEl.addEventListener("transitionend", onIntroEnd);
      fallbackId = window.setTimeout(finishIntro, HERO_INTRO_FALLBACK_MS);
    };

    const startIntro = () => {
      frameId = window.requestAnimationFrame(() => {
        frameId = window.requestAnimationFrame(() => {
          introTimeoutId = window.setTimeout(revealHero, HERO_INTRO_REVEAL_DELAY_MS);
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
      titleEl.removeEventListener("transitionend", onIntroEnd);
    };
  }, [titleRef]);
};

export function Hero() {
  const titleRef = useRef(null);

  useHeroIntro(titleRef);

  return (
    <section id="hero" className="section section--hero" aria-labelledby="hero-heading">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero">
        <h2 ref={titleRef} id="hero-heading" className="hero-title">
          <span className="hero-line">
            <span className="hero-emoji" role="img" aria-label="waving hand">
              👋
            </span>{" "}
            I'm Brandon, a product designer{" "}
          </span>
          <span className="hero-line">driving business impact through </span>
          <span className="hero-line">design craft and execution.</span>
        </h2>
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
          </a>
        </div>
      </div>
    </section>
  );
}
