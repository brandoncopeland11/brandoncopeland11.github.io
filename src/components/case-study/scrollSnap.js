import { prefersReducedMotion } from "../../hooks/useMediaQuery.js";

const getSlideScrollLeft = (viewport, slide) =>
  slide.getBoundingClientRect().left - viewport.getBoundingClientRect().left + viewport.scrollLeft;

export const getClosestSlideIndex = (viewport, slides) => {
  const maxScroll = viewport.scrollWidth - viewport.clientWidth;
  if (slides.length > 1 && maxScroll > 0 && viewport.scrollLeft >= maxScroll - 1) {
    return slides.length - 1;
  }
  return slides.reduce(
    (closest, slide, index) => {
      const dist = Math.abs(getSlideScrollLeft(viewport, slide) - viewport.scrollLeft);
      return dist < closest.dist ? { index, dist } : closest;
    },
    { index: 0, dist: Infinity }
  ).index;
};

export const scrollToSlide = (viewport, slide) => {
  viewport.scrollTo({
    left: getSlideScrollLeft(viewport, slide),
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
};
