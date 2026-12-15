import { useEffect, useRef, useState } from "react";
import { getClosestSlideIndex, scrollToSlide } from "./scrollSnap.js";

export function ExplorationsCarousel({ label, children }) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [isAtEnd, setIsAtEnd] = useState(true);

  const getSlides = () => Array.from(trackRef.current.children);

  useEffect(() => {
    const viewport = viewportRef.current;
    const slides = getSlides();

    const update = () => {
      setIndex(getClosestSlideIndex(viewport, slides));
      setIsAtEnd(viewport.scrollLeft >= viewport.scrollWidth - viewport.clientWidth - 1);
    };
    update();
    viewport.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      viewport.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const goTo = (nextIndex) => {
    const slides = getSlides();
    scrollToSlide(viewportRef.current, slides[Math.max(0, Math.min(slides.length - 1, nextIndex))]);
  };

  return (
    <div className="case-study-explorations-carousel">
      <div
        ref={viewportRef}
        className="case-study-explorations-carousel__viewport"
        tabIndex={0}
        aria-label={label}
      >
        <div ref={trackRef} className="case-study-explorations-carousel__track">
          {children}
        </div>
      </div>
      <div className="case-study-explorations-carousel__controls">
        <button
          type="button"
          className="case-study-explorations-carousel__button"
          aria-label="Previous exploration"
          disabled={index <= 0}
          onClick={() => goTo(index - 1)}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <button
          type="button"
          className="case-study-explorations-carousel__button"
          aria-label="Next exploration"
          disabled={isAtEnd}
          onClick={() => goTo(index + 1)}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>
    </div>
  );
}
