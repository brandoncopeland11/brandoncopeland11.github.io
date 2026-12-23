import { Dialog } from "@base-ui/react/dialog";
import { getPagePrototype } from "./pagePrototypes.js";
import { prototypeDialog } from "./prototypeDialog.js";
import "../../styles/prototype-bar.css";

/** Compact "try it yourself" button for the case study header, with the screens poking out. */
export function HeroPrototypeButton() {
  const prototype = getPagePrototype();
  if (!prototype?.showInBar) return null;

  const { Component, preview, variants, color } = prototype;
  const isWide = ["tablet", "desktop"].includes(Component?.device);
  const screens = variants ?? [{ id: isWide ? "tablet" : "phone", preview }];
  const layout = variants ? "family" : screens[0].id;

  return (
    <Dialog.Trigger
      handle={prototypeDialog}
      className={`prototype-hero-cta prototype-hero-cta--${layout}`}
      style={color ? { "--prototype-bar-color": color } : undefined}
    >
      <span className="prototype-hero-cta__screens" aria-hidden="true">
        {screens.map((screen) => (
          <img
            key={screen.id}
            className={`prototype-hero-cta__screen prototype-hero-cta__screen--${screen.id}`}
            src={screen.preview}
            alt=""
            decoding="async"
          />
        ))}
      </span>
      Try it yourself
      <span className="material-symbols-outlined" aria-hidden="true">
        open_in_full
      </span>
    </Dialog.Trigger>
  );
}
