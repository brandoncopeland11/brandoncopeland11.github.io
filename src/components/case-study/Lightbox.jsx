import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";

const LightboxContext = createContext(null);

export const useLightbox = () => useContext(LightboxContext);

export function LightboxProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [image, setImage] = useState(null);

  const openImage = useCallback((nextImage) => {
    setImage(nextImage);
    setIsOpen(true);
  }, []);

  const value = useMemo(() => ({ openImage }), [openImage]);

  return (
    <LightboxContext.Provider value={value}>
      {children}
      <Dialog.Root
        open={isOpen}
        onOpenChange={setIsOpen}
        onOpenChangeComplete={(open) => {
          if (!open) setImage(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="case-study-lightbox__backdrop" />
          <Dialog.Viewport className="case-study-lightbox">
            <Dialog.Popup className="case-study-lightbox__dialog" aria-label="Enlarged image">
              <Dialog.Close className="case-study-lightbox__close" aria-label="Close">
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </Dialog.Close>
              {image && (
                <figure className="case-study-lightbox__figure">
                  <img
                    className="case-study-lightbox__image"
                    src={image.src}
                    alt={image.alt}
                    decoding="async"
                  />
                  {image.caption && (
                    <figcaption className="case-study-lightbox__caption">{image.caption}</figcaption>
                  )}
                </figure>
              )}
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
    </LightboxContext.Provider>
  );
}
