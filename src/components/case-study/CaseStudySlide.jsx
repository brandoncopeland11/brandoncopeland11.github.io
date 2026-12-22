import { ZoomableImage } from "./ZoomableImage.jsx";

export function CaseStudySlide({ src, alt, width, height, eager = false, id, navLabel }) {
  return (
    <figure
      className="case-study-visual"
      id={id}
      data-subnav-item={navLabel ? "" : undefined}
      data-subnav-label={navLabel}
    >
      <ZoomableImage
        className="case-study-image"
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </figure>
  );
}
