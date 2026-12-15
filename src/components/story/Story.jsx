import { useCallback, useEffect, useRef, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { storySlides } from "../../data/story.js";
import { useReducedMotion, prefersReducedMotion } from "../../hooks/useMediaQuery.js";
import { createStoryMusic, readSoundPreference, writeSoundPreference } from "../../storyMusic.js";
import storyMusicSrc from "../../assets/audio/story-music.mp3";
import { StorySlide } from "./StorySlide.jsx";
import "../../styles/story.css";

const STORY_HASH = "#story";
const RESUME_STORAGE_KEY = "portfolio.story.resumeIndex";
const HOLD_DELAY_MS = 180;
const SWIPE_THRESHOLD_PX = 48;
const CLOSE_ANIMATION_MS = 320;
const TOTAL_SECONDS = storySlides.reduce((sum, slide) => sum + slide.duration, 0);

const music = createStoryMusic({ src: storyMusicSrc });
const storyEvents = new EventTarget();

const readResumeIndex = () => {
  try {
    const value = Number.parseInt(sessionStorage.getItem(RESUME_STORAGE_KEY) ?? "", 10);
    return Number.isNaN(value) ? null : value;
  } catch {
    return null;
  }
};

const writeResumeIndex = (index) => {
  try {
    if (index === null) sessionStorage.removeItem(RESUME_STORAGE_KEY);
    else sessionStorage.setItem(RESUME_STORAGE_KEY, String(index));
  } catch {
    // Resuming is a nice-to-have; ignore storage failures.
  }
};

const initialResumeIndex = readResumeIndex();
writeResumeIndex(null);

const formatTimeLeft = (seconds) => {
  const total = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(total / 60);
  const secs = String(total % 60).padStart(2, "0");
  return `${minutes}:${secs} left`;
};

/** Plain #story link so Back closes the story. */
export function StoryLink({ onClick, ...props }) {
  return (
    <a
      href={STORY_HASH}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        // Start audio inside the click so Safari counts it as user-initiated.
        if (readSoundPreference()) {
          music.restart();
          music.play();
        }
        if (window.location.hash === STORY_HASH) storyEvents.dispatchEvent(new Event("open"));
      }}
    />
  );
}

export function Story() {
  const reducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const [direction, setDirection] = useState("forward");
  const [isPaused, setIsPaused] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [isSoundOn, setIsSoundOn] = useState(readSoundPreference);
  const [isAwaitingGesture, setIsAwaitingGesture] = useState(false);
  const [timeLeft, setTimeLeft] = useState(formatTimeLeft(TOTAL_SECONDS));
  const [announcement, setAnnouncement] = useState("");

  const popupRef = useRef(null);
  const stageRef = useRef(null);
  const activeFillRef = useRef(null);
  const indexRef = useRef(0);
  const hasHistoryEntryRef = useRef(false);
  const restoreFocusRef = useRef(true);
  const pointerRef = useRef(null);
  const holdTimerRef = useRef(null);

  const slide = storySlides[index];
  const isLast = index === storySlides.length - 1;

  const goTo = useCallback((nextIndex, { announce = true } = {}) => {
    const clamped = Math.max(0, Math.min(storySlides.length - 1, nextIndex));
    setDirection(clamped >= indexRef.current ? "forward" : "back");
    indexRef.current = clamped;
    setIndex(clamped);
    setRunKey((key) => key + 1);
    if (announce) {
      setAnnouncement(
        `Slide ${clamped + 1} of ${storySlides.length}: ${storySlides[clamped].title}`
      );
    }
  }, []);

  const next = useCallback(() => {
    if (indexRef.current < storySlides.length - 1) goTo(indexRef.current + 1);
  }, [goTo]);

  const prev = useCallback(() => goTo(indexRef.current - 1), [goTo]);

  const open = useCallback(
    ({ startIndex = 0 } = {}) => {
      if (window.location.hash !== STORY_HASH) {
        const { pathname, search } = window.location;
        window.history.replaceState(window.history.state, "", `${pathname}${search}${STORY_HASH}`);
      }

      restoreFocusRef.current = true;
      setIsHolding(false);
      setIsPaused(false);
      if (startIndex === 0) music.restart();
      goTo(startIndex);
      setIsOpen(true);
    },
    [goTo]
  );

  const close = useCallback(({ restoreFocus = true } = {}) => {
    restoreFocusRef.current = restoreFocus;

    if (window.location.hash === STORY_HASH) {
      if (hasHistoryEntryRef.current) {
        hasHistoryEntryRef.current = false;
        window.history.back();
      } else {
        const { pathname, search } = window.location;
        window.history.replaceState(window.history.state, "", `${pathname}${search}`);
      }
    }

    setIsOpen(false);
  }, []);

  const setSoundOn = (on) => {
    setIsSoundOn(on);
    setIsAwaitingGesture(false);
    writeSoundPreference(on);
    if (on) music.play();
  };

  // Keep the URL hash and the dialog in sync, including deep links and Back.
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === STORY_HASH) {
        hasHistoryEntryRef.current = true;
        open();
      } else {
        hasHistoryEntryRef.current = false;
        close();
      }
    };
    const onOpenRequest = () => open();

    window.addEventListener("hashchange", onHashChange);
    storyEvents.addEventListener("open", onOpenRequest);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      storyEvents.removeEventListener("open", onOpenRequest);
    };
  }, [open, close]);

  useEffect(() => {
    if (window.location.hash === STORY_HASH) {
      open({
        startIndex:
          initialResumeIndex !== null && initialResumeIndex < storySlides.length
            ? initialResumeIndex
            : 0,
      });
    }
  }, [open]);

  // Music follows the open, paused, and sound states.
  useEffect(() => {
    const shouldPlay = isOpen && isSoundOn && !isPaused;
    if (!shouldPlay) {
      music.pause();
      return;
    }
    if (isAwaitingGesture) return;

    let cancelled = false;
    music.play().then((started) => {
      if (!started && !cancelled) setIsAwaitingGesture(true);
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, isSoundOn, isPaused, isAwaitingGesture]);

  // Browsers block audio until the visitor interacts (e.g. landing on /#story directly).
  useEffect(() => {
    const popup = popupRef.current;
    if (!isAwaitingGesture || !popup) return;

    const retry = (event) => {
      if (event.target instanceof Element && event.target.closest("[data-story-sound]")) return;
      music.play();
      setIsAwaitingGesture(false);
    };

    popup.addEventListener("pointerdown", retry);
    popup.addEventListener("keydown", retry);
    return () => {
      popup.removeEventListener("pointerdown", retry);
      popup.removeEventListener("keydown", retry);
    };
  }, [isAwaitingGesture, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const updateTimeLeft = () => {
      const animation = activeFillRef.current?.getAnimations?.()[0];
      const elapsedMs = typeof animation?.currentTime === "number" ? animation.currentTime : 0;
      const before = storySlides
        .slice(0, indexRef.current)
        .reduce((sum, item) => sum + item.duration, 0);
      setTimeLeft(formatTimeLeft(TOTAL_SECONDS - before - elapsedMs / 1000));
    };

    updateTimeLeft();
    const intervalId = window.setInterval(updateTimeLeft, 500);
    return () => window.clearInterval(intervalId);
  }, [isOpen, index]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) setIsPaused(true);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  const handleOpenChange = (nextOpen) => {
    if (!nextOpen) close();
  };

  const handleOpenChangeComplete = (nextOpen) => {
    document.body.classList.toggle("is-story-open", nextOpen);
  };

  useEffect(() => {
    if (isOpen) document.body.classList.add("is-story-open");
  }, [isOpen]);

  const handleFillAnimationEnd = () => {
    if (indexRef.current < storySlides.length - 1) next();
    else setIsPaused(true);
  };

  const handleLinkClick = (event) => {
    const link = event.currentTarget;
    const url = new URL(link.href, window.location.href);
    const isSamePage =
      url.origin === window.location.origin && url.pathname === window.location.pathname;

    if (isSamePage && url.hash) {
      event.preventDefault();
      close({ restoreFocus: false });
      const reduced = prefersReducedMotion();
      window.setTimeout(() => {
        document.querySelector(url.hash)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }, reduced ? 0 : CLOSE_ANIMATION_MS);
      return;
    }

    if (link.target === "_blank" || url.protocol === "mailto:") {
      setIsPaused(true);
      return;
    }

    // Leaving for a case study: come back to this slide if they hit Back.
    writeResumeIndex(indexRef.current);
  };

  const handleKeyDown = (event) => {
    if (event.target instanceof Element && event.target.closest("a, button") && event.key === " ") return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === " " || event.key === "k") {
      event.preventDefault();
      setIsPaused((paused) => !paused);
    } else if (event.key === "m") {
      setSoundOn(!isSoundOn || isAwaitingGesture);
    }
  };

  // Tap left third to go back, anywhere else to go forward, hold to pause, swipe to navigate.
  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest("a, button")) return;

    pointerRef.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(() => setIsHolding(true), HOLD_DELAY_MS);
  };

  const endPointer = (event, { cancelled = false } = {}) => {
    const start = pointerRef.current;
    if (!start || event.pointerId !== start.id) return;

    window.clearTimeout(holdTimerRef.current);
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const wasHolding = isHolding;
    pointerRef.current = null;
    if (wasHolding) setIsHolding(false);
    if (cancelled) return;

    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next();
      else prev();
      return;
    }

    if (dy > SWIPE_THRESHOLD_PX * 2 && Math.abs(dy) > Math.abs(dx)) {
      close();
      return;
    }

    if (wasHolding || Math.abs(dx) > 8 || Math.abs(dy) > 8) return;
    if (window.getSelection()?.toString()) return;

    const bounds = stageRef.current.getBoundingClientRect();
    if (event.clientX - bounds.left < bounds.width / 3) prev();
    else next();
  };

  const isAudible = isSoundOn && !isAwaitingGesture;
  const colorStyle = Object.fromEntries(slide.colors.map((color, i) => [`--story-c${i + 1}`, color]));

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={handleOpenChange}
      onOpenChangeComplete={handleOpenChangeComplete}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="story-backdrop" />
        <Dialog.Popup
          ref={popupRef}
          id="story"
          className={[
            "story",
            (isPaused || isHolding) && "is-paused",
            index === 0 && "is-first",
            isLast && "is-last",
          ]
            .filter(Boolean)
            .join(" ")}
          data-direction={direction}
          style={colorStyle}
          aria-label="Get to know Brandon in 2 minutes"
          initialFocus={stageRef}
          finalFocus={() => restoreFocusRef.current}
          onKeyDown={handleKeyDown}
        >
          <div className="story__bg" aria-hidden="true">
            <span className="story__glow story__glow--one" />
            <span className="story__glow story__glow--two" />
            <span className="story__glow story__glow--three" />
            <span className="story__grain" />
          </div>
          <div className="story__chrome">
            <div className="story__progress" role="group" aria-label="Story chapters">
              {storySlides.map((item, i) => (
                <button
                  key={item.id}
                  className={[
                    "story__segment",
                    i < index && "is-done",
                    i === index && "is-active",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  type="button"
                  aria-label={`Go to slide ${i + 1}: ${item.chapter}`}
                  aria-current={i === index ? "step" : undefined}
                  style={{ "--story-duration": `${item.duration}s` }}
                  onClick={() => goTo(i)}
                >
                  {i === index ? (
                    <span
                      key={runKey}
                      ref={activeFillRef}
                      className="story__segment-fill"
                      onAnimationEnd={handleFillAnimationEnd}
                    />
                  ) : (
                    <span className="story__segment-fill" />
                  )}
                </button>
              ))}
            </div>
            <div className="story__header">
              <div className="story__identity">
                <img
                  className="story__avatar"
                  src={storySlides[0].photo}
                  alt=""
                  width="36"
                  height="36"
                  decoding="async"
                />
                <span className="story__identity-copy">
                  <strong>Brandon Copeland</strong>
                  <span>
                    {slide.chapter} · {timeLeft}
                  </span>
                </span>
              </div>
              <div className="story__controls">
                <button
                  className={`story__control story__control--sound${isAwaitingGesture ? " is-awaiting" : ""}`}
                  type="button"
                  data-story-sound
                  aria-label={isAudible ? "Mute music" : "Play music"}
                  onClick={() => setSoundOn(!isSoundOn || isAwaitingGesture)}
                >
                  <span className="material-symbols-rounded" aria-hidden="true">
                    {isAudible ? "volume_up" : "volume_off"}
                  </span>
                </button>
                <button
                  className="story__control"
                  type="button"
                  aria-label={isPaused ? "Play story" : "Pause story"}
                  onClick={() => setIsPaused((paused) => !paused)}
                >
                  <span className="material-symbols-rounded" aria-hidden="true">
                    {isPaused ? "play_arrow" : "pause"}
                  </span>
                </button>
                <Dialog.Close className="story__control" aria-label="Close story">
                  <span className="material-symbols-rounded" aria-hidden="true">
                    close
                  </span>
                </Dialog.Close>
              </div>
            </div>
          </div>
          <div
            ref={stageRef}
            className="story__stage"
            tabIndex={-1}
            onPointerDown={handlePointerDown}
            onPointerUp={(event) => endPointer(event)}
            onPointerCancel={(event) => endPointer(event, { cancelled: true })}
          >
            {storySlides.map((item, i) => (
              <StorySlide
                key={item.id}
                slide={item}
                index={i}
                isActive={i === index}
                isNearby={i === index || i === index + 1}
                runKey={runKey}
                reducedMotion={reducedMotion}
                onLinkClick={handleLinkClick}
                onReplay={() => {
                  music.restart();
                  goTo(0);
                  setIsPaused(false);
                }}
              />
            ))}
          </div>
          <button
            className="story__nav story__nav--prev"
            type="button"
            aria-label="Previous slide"
            onClick={prev}
          >
            <span className="material-symbols-rounded" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <button
            className="story__nav story__nav--next"
            type="button"
            aria-label="Next slide"
            onClick={next}
          >
            <span className="material-symbols-rounded" aria-hidden="true">
              chevron_right
            </span>
          </button>
          <p className="sr-only" aria-live="polite">
            {announcement}
          </p>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
