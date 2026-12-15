import { useEffect, useRef, useState } from "react";
import { getClosestSlideIndex, scrollToSlide } from "./scrollSnap.js";

/** "At a glance" cards; on narrow screens they scroll sideways with dot navigation. */
export function DecisionCarousel({ children }) {
  const listRef = useRef(null);
  const [labels, setLabels] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    const slides = Array.from(list.children);
    setLabels(
      slides.map((slide, index) => slide.querySelector("dt")?.textContent?.trim() || `Card ${index + 1}`)
    );

    const update = () => setActiveIndex(getClosestSlideIndex(list, slides));
    update();
    list.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      list.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <aside className="case-study-decision" aria-label="At a glance">
      <dl ref={listRef}>{children}</dl>
      {labels.length > 1 && (
        <div className="case-study-decision__dots" role="group" aria-label="At a glance">
          {labels.map((label, index) => (
            <button
              key={label}
              type="button"
              className={`case-study-decision__dot${index === activeIndex ? " is-active" : ""}`}
              aria-label={`Show ${label.toLowerCase()}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => scrollToSlide(listRef.current, listRef.current.children[index])}
            />
          ))}
        </div>
      )}
    </aside>
  );
}
