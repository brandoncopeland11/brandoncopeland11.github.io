import { useLightbox } from "./Lightbox.jsx";

const getCaption = (img) =>
  img.closest("figure")?.querySelector("figcaption")?.textContent.trim() || img.alt.trim() || "";

export function ZoomableImage({ className = "", alt = "", ...props }) {
  const { openImage } = useLightbox();

  const open = (event) => {
    event.preventDefault();
    const img = event.currentTarget;
    openImage({ src: img.currentSrc || img.src, alt: img.alt, caption: getCaption(img) });
  };

  return (
    <img
      {...props}
      alt={alt}
      className={`${className} case-study-image--zoomable`.trim()}
      tabIndex={0}
      role="button"
      aria-label={alt.trim() ? `View larger: ${alt.trim()}` : "View image larger"}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") open(event);
      }}
    />
  );
}
