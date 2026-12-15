import { prefersReducedMotion } from "../hooks/useMediaQuery.js";

const rootEl = document.documentElement;

const PAGE_REVEAL_MS = 80;
const PAGE_LEAVE_MS = 450;

const revealPage = () => {
  rootEl.classList.remove("is-loading", "is-leaving");
  rootEl.classList.add("is-ready");
};

export const initPageTransitions = () => {
  if (prefersReducedMotion()) revealPage();
  else window.setTimeout(revealPage, PAGE_REVEAL_MS);

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) revealPage();
  });

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target instanceof Element ? event.target.closest("a") : null;
    if (!link || link.target || link.hasAttribute("download")) return;

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.hash) return;
    if (url.href === window.location.href) return;

    if (prefersReducedMotion()) return;

    event.preventDefault();
    rootEl.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = url.href;
    }, PAGE_LEAVE_MS);
  });
};
