import { useEffect, useRef, useState } from "react";
import {
  DevicePrototype,
  PlaceholderCard,
  PROTOTYPE_ASSETS,
  useDragScroll,
  useToast,
} from "./DevicePrototype.jsx";

const ASSETS = PROTOTYPE_ASSETS.collectionAds;

const ITEMS = [
  {
    name: "Smooth Peanut Butter 1kg",
    merchant: "Sobeys",
    merchantModifier: "sobeys",
    merchantLogo: { src: `${ASSETS}/sobeys-logo.png`, width: 20, height: 8 },
    product: { src: `${ASSETS}/product-smooth.png`, width: 88, height: 80 },
  },
  {
    name: "Crunchy Peanut Butter 1kg",
    merchant: "No Frills",
    merchantModifier: "nofrills",
    merchantLogo: { src: `${ASSETS}/nofrills-wordmark-1.svg`, width: 18, height: 4 },
    product: { src: `${ASSETS}/product-crunchy.png`, width: 80, height: 80 },
  },
  {
    name: "Extra Roasted Peanut Butter 1kg",
    merchant: "No Frills",
    merchantModifier: "nofrills",
    merchantLogo: { src: `${ASSETS}/nofrills-wordmark-1.svg`, width: 18, height: 4 },
    product: { src: `${ASSETS}/product-extra-roasted.png`, width: 80, height: 80 },
  },
];

const ICON_PATHS = {
  play: "M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18c.62-.39.62-1.29 0-1.69L9.54 5.98C8.87 5.55 8 6.03 8 6.82Z",
  pause: "M8 5c.55 0 1 .2 1.41.59.4.4.59.86.59 1.41v10c0 .55-.2 1.02-.59 1.41C9 18.8 8.55 19 8 19s-1.02-.2-1.41-.59C6.2 18.02 6 17.55 6 17V7c0-.55.2-1.01.59-1.41C6.98 5.2 7.45 5 8 5Zm8 0c.55 0 1.02.2 1.41.59.4.4.59.86.59 1.41v10c0 .55-.2 1.02-.59 1.41C17.02 18.8 16.55 19 16 19s-1.02-.2-1.41-.59C14.2 18.02 14 17.55 14 17V7c0-.55.2-1.01.59-1.41C14.98 5.2 15.45 5 16 5Z",
  mute: "M7 15H4c-.28 0-.52-.1-.71-.29A.97.97 0 0 1 3 14v-4c0-.28.1-.52.29-.71C3.48 9.1 3.72 9 4 9h3l3.3-3.3c.32-.32.68-.39 1.09-.21.41.17.61.49.61.93v11.15c0 .45-.2.76-.61.94-.41.17-.77.1-1.09-.21L7 15Zm11-1.6-1.9 1.9a.96.96 0 0 1-.7.27c-.28 0-.52-.09-.7-.27a.96.96 0 0 1-.28-.7c0-.28.1-.52.27-.7L16.6 12l-1.9-1.9a.96.96 0 0 1-.27-.7c0-.28.09-.51.27-.7.18-.18.42-.27.7-.27.28 0 .52.09.7.27L18 10.6l1.9-1.9c.18-.18.42-.27.7-.27.28 0 .51.09.7.27.18.19.27.42.27.7 0 .28-.09.52-.27.7L19.4 12l1.9 1.9c.18.18.27.42.27.7 0 .28-.09.52-.27.7a.96.96 0 0 1-.7.27c-.28 0-.52-.09-.7-.27L18 13.4Z",
  volume: "M7 15H4c-.28 0-.52-.1-.71-.29A.97.97 0 0 1 3 14v-4c0-.28.1-.52.29-.71C3.48 9.1 3.72 9 4 9h3l3.3-3.3c.32-.32.68-.39 1.09-.21.41.17.61.49.61.93v11.15c0 .45-.2.76-.61.94-.41.17-.77.1-1.09-.21L7 15Zm9.55 1.55a.9.9 0 0 1-.28-.67c0-.27.09-.5.28-.68A3.47 3.47 0 0 0 17.5 13c0-.8-.32-1.57-.95-2.2a.9.9 0 0 1-.27-.67c0-.27.09-.5.27-.68.18-.18.41-.27.68-.27s.49.09.67.27A5.1 5.1 0 0 1 19.35 13a5.1 5.1 0 0 1-1.45 3.55.91.91 0 0 1-.67.27.9.9 0 0 1-.68-.27Zm-1.9-1.9a.9.9 0 0 1-.27-.67c0-.27.09-.5.27-.68.23-.23.35-.53.35-.9s-.12-.73-.35-.96a.9.9 0 0 1-.27-.69c0-.27.09-.5.27-.68.18-.19.41-.28.69-.28.27 0 .5.09.68.28A3.13 3.13 0 0 1 16.9 12.4c0 .93-.29 1.69-.87 2.27a.93.93 0 0 1-.69.28.9.9 0 0 1-.69-.28Z",
  add: [
    "M7 0c.27 0 .52.1.71.29.18.18.29.44.29.71v12c0 .27-.11.52-.29.71A.97.97 0 0 1 7 14a.97.97 0 0 1-.71-.29A.97.97 0 0 1 6 13V1c0-.27.1-.53.29-.71C6.48.1 6.73 0 7 0Z",
    "M1 6c.27 0 .52.1.71.29.18.18.29.44.29.71s-.11.52-.29.71A.97.97 0 0 1 1 8H13c.27 0 .52-.11.71-.29.18-.19.29-.44.29-.71s-.11-.53-.29-.71A.97.97 0 0 1 13 6H1Z",
  ],
  check: "M5.425 11.9 1.4 7.875l1.225-1.225 2.8 2.8 6.3-6.3 1.225 1.225L5.425 11.9Z",
};

const formatDuration = (seconds) => {
  const remaining = Math.max(0, Math.floor(seconds));
  return `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}`;
};

function VideoIcon({ path }) {
  return (
    <svg className="collection-ad__video-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path fill="#fff" d={path} />
    </svg>
  );
}

function AdItem({ item, isAdded, onToggle, onOpen }) {
  return (
    <article className="collection-ad__item" onClick={onOpen}>
      <div className="collection-ad__merchant">
        <span className={`collection-ad__merchant-logo collection-ad__merchant-logo--${item.merchantModifier}`}>
          <img {...item.merchantLogo} alt="" decoding="async" />
        </span>{" "}
        <span>{item.merchant}</span>
      </div>
      <button
        className={`collection-ad__clip${isAdded ? " is-added" : ""}`}
        type="button"
        aria-pressed={isAdded}
        aria-label={isAdded ? `Remove ${item.name} from list` : `Add ${item.name} to list`}
        onClick={(event) => {
          event.stopPropagation();
          onToggle();
        }}
      >
        {isAdded ? (
          <svg className="collection-ad__clip-icon" viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
            <path fill="#07875C" d={ICON_PATHS.check} />
          </svg>
        ) : (
          <svg className="collection-ad__clip-icon" viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
            {ICON_PATHS.add.map((d) => (
              <path key={d} fill="#0F72EA" d={d} />
            ))}
          </svg>
        )}
      </button>{" "}
      <img className="collection-ad__product" {...item.product} alt="" decoding="async" />
      <div className="collection-ad__info">
        <p className="collection-ad__name">{item.name}</p>
        <p className="collection-ad__save">SAVE $1</p>
        <p className="collection-ad__price">$3.99</p>
      </div>
    </article>
  );
}

export function CollectionAdsPrototype() {
  const { toast, showToast } = useToast();
  const [isDragging, setIsDragging] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [remaining, setRemaining] = useState(null);
  const [addedItems, setAddedItems] = useState(() => new Set());
  const mediaRef = useRef(null);
  const railRef = useRef(null);

  useDragScroll(railRef, setIsDragging);

  useEffect(() => {
    mediaRef.current.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const media = mediaRef.current;
    setIsPlaying(!media.paused);
    if (media.paused) media.play().catch(() => {});
  }, []);

  const syncRemaining = () => {
    const media = mediaRef.current;
    if (!Number.isFinite(media.duration) || media.duration <= 0) return;
    setRemaining(Math.max(0, media.duration - media.currentTime));
  };

  const togglePlay = () => {
    const media = mediaRef.current;
    if (isPlaying) media.pause();
    else media.play().catch(() => {});
  };

  const toggleItem = (name) => {
    setAddedItems((current) => {
      const next = new Set(current);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  return (
    <DevicePrototype kind="collection-ads" isDragging={isDragging} toast={toast}>
      <div
        className="device-prototype__body"
        role="region"
        aria-label="Interactive Collection Ads prototype. Play the video, swipe the carousel, and add items."
      >
        <PlaceholderCard />
        <article className="collection-ad">
          <div className="collection-ad__card">
            <header className="collection-ad__top-bar">
              <button
                className="collection-ad__brand"
                type="button"
                aria-label="Open Kraft brand page"
                onClick={() => showToast("Opens the Kraft brand page")}
              >
                <img
                  className="collection-ad__brand-logo"
                  src={`${ASSETS}/kraft-logo.png`}
                  alt=""
                  width="20"
                  height="20"
                  decoding="async"
                />{" "}
                <span>Kraft</span>{" "}
                <img
                  className="collection-ad__brand-chevron"
                  src={`${ASSETS}/chevron-outline.svg`}
                  alt=""
                  width="4"
                  height="8"
                  decoding="async"
                />
              </button>{" "}
              <span className="collection-ad__tag">Sponsored</span>
            </header>
            <div className={`collection-ad__video${isPlaying ? " is-playing" : ""}`}>
              <video
                ref={mediaRef}
                className="collection-ad__media"
                src={`${ASSETS}/kraft-ad.mp4`}
                poster={`${ASSETS}/kraft-video.png`}
                muted
                loop
                playsInline
                autoPlay
                disablePictureInPicture
                controlsList="nodownload nofullscreen noremoteplayback"
                onLoadedMetadata={syncRemaining}
                onDurationChange={syncRemaining}
                onTimeUpdate={syncRemaining}
                onPlay={() => {
                  setIsPlaying(true);
                  syncRemaining();
                }}
                onPause={() => {
                  setIsPlaying(false);
                  syncRemaining();
                }}
              />
              <span className="collection-ad__duration">
                {remaining === null ? "0:00" : formatDuration(remaining)}
              </span>{" "}
              <button
                className="collection-ad__video-btn collection-ad__video-btn--play"
                type="button"
                aria-pressed={isPlaying}
                aria-label={isPlaying ? "Pause sponsored video" : "Play sponsored video"}
                onClick={togglePlay}
              >
                <VideoIcon path={isPlaying ? ICON_PATHS.pause : ICON_PATHS.play} />
              </button>{" "}
              <button
                className="collection-ad__video-btn collection-ad__video-btn--mute"
                type="button"
                aria-pressed={isMuted}
                aria-label={isMuted ? "Unmute sponsored video" : "Mute sponsored video"}
                onClick={() => setIsMuted((muted) => !muted)}
              >
                <VideoIcon path={isMuted ? ICON_PATHS.mute : ICON_PATHS.volume} />
              </button>
            </div>
          </div>
          <div ref={railRef} className="collection-ad__items">
            {ITEMS.map((item) => (
              <AdItem
                key={item.name}
                item={item}
                isAdded={addedItems.has(item.name)}
                onToggle={() => toggleItem(item.name)}
                onOpen={() => showToast(`Opens ${item.name}`)}
              />
            ))}
          </div>
        </article>
        <PlaceholderCard />
      </div>
    </DevicePrototype>
  );
}
