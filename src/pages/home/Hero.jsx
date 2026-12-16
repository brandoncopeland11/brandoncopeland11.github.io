import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../../hooks/useMediaQuery.js";
import { StoryLink } from "../../components/story/Story.jsx";

const HERO_INTRO_REVEAL_DELAY_MS = 140;
const HERO_INTRO_FALLBACK_MS = 1100;
const HERO_WORD_INTERVAL_MS = 2400;
const HERO_WORDS = [
  "user research",
  "collaboration",
  "rapid prototyping",
  "design & code",
  "measurable impact",
];
const rootEl = document.documentElement;

function RotatingWord({ words }) {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState();
  const wordRefs = useRef([]);
  const prev = (index - 1 + words.length) % words.length;

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const id = window.setInterval(() => setIndex((n) => (n + 1) % words.length), HERO_WORD_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [words.length]);

  useLayoutEffect(() => {
    const measure = () => setWidth(wordRefs.current[index]?.offsetWidth);
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [index]);

  return (
    <>
      <span className="hero-rotator" style={{ width }} aria-hidden="true">
        {words.map((word, i) => (
          <span
            key={word}
            ref={(el) => (wordRefs.current[i] = el)}
            className={`hero-rotator__word${i === index ? " is-active" : i === prev ? " is-leaving" : ""}`}
          >
            {word}
          </span>
        ))}
      </span>
      <span className="sr-only">{words[0]}</span>
    </>
  );
}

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
          <span className="hero-eyebrow">
            <span className="hero-emoji" role="img" aria-label="waving hand">
              👋
            </span>{" "}
            I'm Brandon, a product designer with 12 years of experience.{" "}
          </span>
          <span className="hero-line">I bring ideas to life </span>
          <span className="hero-line">
            through <RotatingWord words={HERO_WORDS} />.
          </span>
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
