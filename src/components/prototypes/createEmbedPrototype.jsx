/**
 * A hosted prototype (Adobe XD, Figma and similar embed links) inside a device frame.
 * width and height are the prototype's screen size, so it scales without letterboxing.
 * device is "phone", "tablet" or "desktop". Wide screens default to tablet.
 */
export const createEmbedPrototype = ({
  src,
  label,
  width,
  height,
  device = width > height ? "tablet" : "phone",
}) => {
  function EmbedPrototype() {
    return (
      <div
        className={`embed-prototype embed-prototype--${device}`}
        style={{ "--embed-width": width, "--embed-height": height }}
      >
        <iframe className="embed-prototype__screen" src={src} title={label} />
      </div>
    );
  }

  EmbedPrototype.device = device;
  return EmbedPrototype;
};
