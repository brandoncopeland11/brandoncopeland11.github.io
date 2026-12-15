import { useEffect } from "react";

/** Content renders after load, so the browser's own jump to the URL hash misses its target. */
export const useInitialHashScroll = ({ ignore = [] } = {}) => {
  useEffect(() => {
    const { hash } = window.location;
    if (!hash || ignore.includes(hash)) return;

    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    target?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);
};
