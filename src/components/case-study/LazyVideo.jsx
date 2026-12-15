import { useEffect, useRef } from "react";

/** Autoplaying, muted loop that only downloads once it nears the viewport. */
export function LazyVideo({ src, ...props }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const loadAndPlay = () => {
      video.muted = true;
      video.src = src;
      video.preload = "auto";
      video.load();
      video.play().catch(() => {});
    };

    if (!("IntersectionObserver" in window)) {
      loadAndPlay();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        loadAndPlay();
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return <video ref={videoRef} {...props} muted loop playsInline preload="none" />;
}
