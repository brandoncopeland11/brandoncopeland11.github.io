import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Tabs } from "@base-ui/react/tabs";
import { getPagePrototype } from "./pagePrototypes.js";
import { prototypeDialog } from "./prototypeDialog.js";
import "../../styles/prototype-bar.css";

/** True once the Overview section has been scrolled past the middle of the screen. */
const usePastOverview = () => {
  const [isPast, setIsPast] = useState(false);

  useEffect(() => {
    const overview = document.querySelector(".case-study-overview");
    if (!overview) return;

    const update = () =>
      setIsPast(overview.getBoundingClientRect().bottom < window.innerHeight * 0.5);

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("pageshow", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("pageshow", update);
    };
  }, []);

  return isPast;
};

function BarPreview({ prototype, onOpen }) {
  const { Component, preview, variants } = prototype;
  if (!variants && !preview) return null;

  const isWide = ["tablet", "desktop"].includes(Component?.device);
  const modifier = variants ? "family" : isWide ? "tablet" : "phone";

  return (
    <div
      className={`prototype-bar__preview prototype-bar__preview--${modifier}`}
      aria-hidden="true"
      onClick={onOpen}
    >
      {variants ? (
        variants.map((variant) => (
          <img
            key={variant.id}
            className={`prototype-bar__device prototype-bar__device--${variant.id}`}
            src={variant.preview}
            alt=""
            decoding="async"
          />
        ))
      ) : (
        <img src={preview} alt="" decoding="async" />
      )}
    </div>
  );
}

// Small screens start on the phone prototype, which is the only one that fits them well.
const getStartingVariant = (variants) => {
  if (!variants) return null;
  const phone = window.matchMedia("(max-width: 640px)").matches
    ? variants.find((variant) => variant.id === "phone")
    : null;
  return (phone ?? variants[0]).id;
};

function OverlayContent({ prototype }) {
  const { Component, variants, title, description } = prototype;
  const [activeId, setActiveId] = useState(() => getStartingVariant(variants));
  // Each prototype loads when first chosen, then stays loaded so progress is kept.
  const [visitedIds, setVisitedIds] = useState(() => new Set([activeId]));

  const selectVariant = (id) => {
    setActiveId(id);
    setVisitedIds((current) => new Set(current).add(id));
  };

  const content = (
    <>
      <header className="prototype-overlay__header">
        <div
          className={`prototype-overlay__header-inner${
            variants ? " prototype-overlay__header-inner--tabs" : ""
          } container`}
        >
          <div>
            <Dialog.Title className="prototype-overlay__title">{title}</Dialog.Title>
            <Dialog.Description className="prototype-overlay__description">
              {description}
            </Dialog.Description>
          </div>
          {variants && (
            <Tabs.List className="prototype-overlay__tabs" aria-label="Choose a prototype">
              {variants.map((variant) => (
                <Tabs.Tab key={variant.id} value={variant.id} className="prototype-overlay__tab">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {variant.icon}
                  </span>
                  {variant.label}
                </Tabs.Tab>
              ))}
            </Tabs.List>
          )}
          <Dialog.Close className="prototype-overlay__close">
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
            Close
          </Dialog.Close>
        </div>
      </header>
      <div className="prototype-overlay__stage">
        {variants ? (
          variants.map((variant) => (
            <Tabs.Panel
              key={variant.id}
              value={variant.id}
              className="prototype-overlay__panel"
              keepMounted
            >
              {visitedIds.has(variant.id) && <variant.Component />}
            </Tabs.Panel>
          ))
        ) : (
          <Component />
        )}
      </div>
    </>
  );

  if (!variants) return content;

  return (
    <Tabs.Root
      className="prototype-overlay__tabs-root"
      value={activeId}
      onValueChange={selectVariant}
    >
      {content}
    </Tabs.Root>
  );
}

function Bar({ prototype }) {
  const { title, description, cta, color } = prototype;
  const [isOpen, setIsOpen] = useState(false);
  const isVisible = usePastOverview();
  const style = color ? { "--prototype-bar-color": color } : undefined;

  return (
    <Dialog.Root handle={prototypeDialog} open={isOpen} onOpenChange={setIsOpen}>
      <aside
        className={`prototype-bar${isVisible ? " is-visible" : ""}`}
        aria-label="Interactive prototype"
        inert={!isVisible}
        style={style}
      >
        <div className="prototype-bar__inner container">
          <BarPreview prototype={prototype} onOpen={() => setIsOpen(true)} />
          <div className="prototype-bar__copy">
            <p className="prototype-bar__title">{title}</p>
            <p className="prototype-bar__description">{description}</p>
          </div>
          <Dialog.Trigger className="prototype-bar__cta">
            {/* Small screens only have room for one word. */}
            <span className="prototype-bar__cta-long">{cta}</span>
            <span className="prototype-bar__cta-short">Open</span>
            <span className="material-symbols-outlined" aria-hidden="true">
              open_in_full
            </span>
          </Dialog.Trigger>
        </div>
      </aside>
      <Dialog.Portal>
        <Dialog.Popup className="prototype-overlay" style={style}>
          <OverlayContent prototype={prototype} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function PrototypeBar() {
  const prototype = getPagePrototype();
  return prototype?.showInBar ? <Bar prototype={prototype} /> : null;
}
