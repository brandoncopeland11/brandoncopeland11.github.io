import { AddToListPrototype } from "./AddToListPrototype.jsx";
import { CollectionAdsPrototype } from "./CollectionAdsPrototype.jsx";
import { createEmbedPrototype } from "./createEmbedPrototype.jsx";

const FUSION_XD = "https://xd.adobe.com/embed/e6b3bd03-3d71-416d-9b39-6b49d3a46858-b3e0/screen";

const StaffTabletPrototype = createEmbedPrototype({
  src: `${FUSION_XD}/1b2ea36a-6642-4dae-9b9f-f2f2250629f4/`,
  label: "Student Staff tablet interactive prototype",
  width: 1024,
  height: 768,
});
const STAFF_TABLET_PREVIEW = "/case-studies/project-three/prototype/preview.webp";
const PLAYER_PHONE_PREVIEW = "/case-studies/project-six/prototype/preview.webp";

/**
 * Prototypes by case study folder name (case-studies/<slug>/).
 *
 * showInBar: true opens the prototype from the bottom CTA bar as a full screen overlay.
 *            false keeps it inline, wherever the page renders <InlinePrototype />.
 *
 * To add one to another case study, add an entry here with its component and copy.
 * For a hosted prototype, use createEmbedPrototype with its embed link and screen size.
 * preview (optional) is a still picture of the prototype screen for the bar thumbnail.
 * variants (optional) replaces Component and preview when a case study has several prototypes.
 *   The bar shows them layered together and the full screen view lets visitors switch.
 * color (optional) sets the bar colour. Keep it dark enough for white text.
 */
const PAGE_PROTOTYPES = {
  "collection-ads": {
    showInBar: true,
    Component: CollectionAdsPrototype,
    preview: "/case-studies/project-one/prototype/preview.webp",
    title: "Try Collection Ads yourself",
    description: "Play the video, swipe the carousel, and add items to your list.",
    cta: "Open prototype",
    color: "#0b63d1",
  },
  "add-to-list-ux": {
    showInBar: true,
    Component: AddToListPrototype,
    preview: "/case-studies/project-two/prototype/preview.webp",
    title: "Try add to list yourself",
    description: "Add eggs from search results and adjust the quantity.",
    cta: "Open prototype",
    color: "#0b63d1",
  },
  "exploring-leagues": {
    showInBar: true,
    Component: createEmbedPrototype({
      src: `${FUSION_XD}/9694608a-1485-421c-abbe-eb9ccf5a3b11/`,
      label: "Fusion Play interactive prototype",
      width: 375,
      height: 812,
    }),
    preview: PLAYER_PHONE_PREVIEW,
    title: "Try Fusion Play yourself",
    description: "Browse activities and filter leagues in the player app.",
    cta: "Open prototype",
    color: "#0b63d1",
  },
  "efficient-score-submission": {
    showInBar: true,
    Component: StaffTabletPrototype,
    preview: STAFF_TABLET_PREVIEW,
    title: "Try live scoring yourself",
    description: "Open a game, then tap a score to use the plus and minus controls.",
    cta: "Open prototype",
    color: "#0b63d1",
  },
  "fusion-play": {
    showInBar: true,
    variants: [
      {
        id: "desktop",
        label: "Admin CMS",
        icon: "desktop_windows",
        Component: createEmbedPrototype({
          src: `${FUSION_XD}/4fdc619c-864a-4c13-a7d1-eb4a40d0af9d/`,
          label: "Admin CMS desktop interactive prototype",
          width: 1920,
          height: 1080,
          device: "desktop",
        }),
        preview: "/case-studies/project-five/prototype/desktop.webp",
      },
      {
        id: "tablet",
        label: "Staff app",
        icon: "tablet_mac",
        Component: StaffTabletPrototype,
        preview: STAFF_TABLET_PREVIEW,
      },
      {
        id: "phone",
        label: "Player app",
        icon: "smartphone",
        Component: createEmbedPrototype({
          src: `${FUSION_XD}/64a99a22-f2a1-48ec-a3f9-9ba8a57fc394/`,
          label: "Player app phone interactive prototype",
          width: 375,
          height: 812,
        }),
        preview: PLAYER_PHONE_PREVIEW,
      },
    ],
    title: "Try Fusion Play yourself",
    description: "Switch between the admin CMS, staff app, and player app.",
    cta: "Open prototypes",
    shortCta: "Open",
    color: "#0b63d1",
  },
};

export const getPagePrototype = () => {
  const slug = window.location.pathname.match(/\/case-studies\/([^/]+)/)?.[1];
  return PAGE_PROTOTYPES[slug] ?? null;
};
