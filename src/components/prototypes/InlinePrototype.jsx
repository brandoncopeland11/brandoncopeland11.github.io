import { getPagePrototype } from "./pagePrototypes.js";

/** The in-page version of this case study's prototype, hidden once it moves to the CTA bar. */
export function InlinePrototype() {
  const prototype = getPagePrototype();
  if (!prototype?.Component || prototype.showInBar) return null;

  const { Component } = prototype;
  return (
    <figure className="case-study-visual case-study-visual--prototype">
      <Component />
      <figcaption>Try it yourself!</figcaption>
    </figure>
  );
}
