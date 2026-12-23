const collectionAdsThumbnail = "/case-studies/project-one/thumbnail-default.png";
const collectionAdsHover = "/case-studies/project-one/thumbnail-hover.png";
const addToListThumbnail = "/case-studies/project-two/images/thumbnail-default.png";
const addToListHover = "/case-studies/project-two/images/thumbnail-hover.png";
const scoreSubmissionThumbnail = "/case-studies/project-three/thumbnail-default.webp";
const flyerSwipingThumbnail = "/case-studies/project-four/thumbnail-default.webp";
const fusionPlayThumbnail = "/case-studies/project-five/thumbnail-default.webp";
const exploringLeaguesThumbnail = "/case-studies/project-six/thumbnail-default.png";

const flippLogo = "/assets/logos/flipp.png";
const innosoftLogo = "/assets/logos/innosoft.png";

/**
 * Case studies shown in the work list and used to drive the
 * "next project" navigation at the bottom of each case study page.
 * Order here is the canonical project order (and the cycle order).
 * featured: shows a "Featured" tag on the tile.
 * company, role, focus: shown under the title, separated by ·
 * image / imageHover: thumbnail pair for default and hover states.
 * imagePosition: object-position for the thumbnail (e.g. "top").
 * openInNewTab: work card opens in a new tab.
 * includeInNextProject: false omits the item from case study "next project" links.
 * description, readTime: optional; shown only in the list view.
 * shortTitle: name used by the "next" link in the case study header.
 */
export const projects = [
  {
    title: "+71% ARPU with shoppable in-feed ads",
    company: "Flipp",
    role: "Lead Product Designer",
    focus: "Ads & Monetization",
    description:
      "Static banners earned revenue but only a 0.29% CTR. I designed a video and shoppable carousel format, validated it across 7 research rounds with 84 users, and lifted Search ARPU 71% and Browse CTR 32%.",
    outcome: "Search ARPU rose 71% and Browse CTR rose 32%.",
    readTime: "7 min read",
    logo: flippLogo,
    href: "/work/collection-ads/",
    shortTitle: "Collection Ads",
    headerImage: "/case-studies/project-one/thumbnail-default.png",
    featured: true,
    image: collectionAdsThumbnail,
    imageHover: collectionAdsHover,
    imageAlt:
      "Flipp Collection Ads: Search and Browse in-feed ad units with shoppable carousel",
  },
  {
    title: "Unified add to list across Search, Browse, and flyers",
    company: "Flipp",
    role: "Lead Product Designer",
    focus: "Core UX",
    description:
      "57% of monthly users added items to their list, but only 38% ever opened it. I designed consistent add states, feedback that shows where items go, and quantity controls.",
    outcome: "57% of monthly users added items to their list. 38% ever opened it.",
    readTime: "6 min read",
    logo: flippLogo,
    href: "/work/add-to-list/",
    shortTitle: "Add to List",
    headerImage: "/case-studies/project-two/images/Intro1.png",
    image: addToListThumbnail,
    imageHover: addToListHover,
    imageAlt: "Flipp add to list UX: search results and flyer add-to-list flows",
  },
  {
    id: "fusion-play",
    title: "Launched a 0-to-1 product to 30k+ users",
    company: "Fusion",
    role: "UX Design Lead",
    focus: "0-to-1 Product",
    description:
      "Fusion Play is a platform for universities and colleges to manage intramural activities. I designed the player app, staff app, and admin CMS, and it launched to 50+ schools.",
    outcome: "A 0-to-1 product launched to more than 30,000 users.",
    readTime: "6 min read",
    logo: innosoftLogo,
    href: "/work/fusion-play/",
    shortTitle: "Fusion Play",
    headerImage: "/case-studies/project-five/thumbnail-default.webp",
    headerColor: "#2b2730",
    image: fusionPlayThumbnail,
    imageAlt: "Fusion Play product overview cover image",
    imagePosition: "top",
  },
  {
    title: "+9% cross-browse adoption with swipe education",
    cardTitleLines: ["+9% cross-browse adoption", "with swipe education"],
    company: "Flipp",
    role: "Lead Product Designer",
    focus: "Growth & Engagement",
    description:
      "Flyer recommendations hold 71% of session time but hadn't changed in 5 years. I added swipe education, a next-flyer peek, and pagination that lifted cross-browse adoption 9% and cross-browse ad clicks 44% per user.",
    outcome: "Cross-browse adoption rose 9% and ad clicks rose 44% per user.",
    readTime: "3 min read",
    logo: flippLogo,
    href: "/work/flyer-swiping/",
    shortTitle: "Flyer Swiping",
    headerImage: "/case-studies/project-four/thumbnail-default.webp",
    image: flyerSwipingThumbnail,
    imageAlt: "Flipp flyer swiping case study cover image.",
    headerColor: "#1f2b26",
  },
  {
    id: "exploring-leagues",
    title: "Simplified finding and joining intramural leagues",
    company: "Fusion",
    role: "UX Design Lead",
    focus: "Discovery & Filtering",
    description:
      "I led the design for a new app dedicated to students interested in intramural sports. Fusion Play is now used by 50+ universities and colleges, with 30k+ player app downloads.",
    outcome: "Students can find and join preferred teams and activities more easily.",
    readTime: "3 min read",
    logo: innosoftLogo,
    href: "/work/exploring-leagues/",
    shortTitle: "Exploring Leagues",
    headerImage: "/case-studies/project-six/thumbnail-default.png",
    headerColor: "#0b1218",
    image: exploringLeaguesThumbnail,
    imageAlt: "Fusion Play exploring leagues: browse activities and registration closing soon",
    imagePosition: "top",
  },
  {
    title: "Faster live scorekeeping staff can trust",
    company: "Fusion",
    role: "UX Design Lead",
    focus: "Tablet UX",
    description:
      "Student staff struggled to track scores and trust submissions during live games. I designed a tablet flow that cuts extra steps and helps them feel confident in what they enter.",
    outcome: "In-game score submission is faster, and staff trust what they submit.",
    logo: innosoftLogo,
    href: "/work/live-scoring/",
    shortTitle: "Live Scoring",
    headerImage: "/case-studies/project-three/thumbnail-default.webp",
    headerColor: "#2b2233",
    readTime: "4 min read",
    image: scoreSubmissionThumbnail,
    imageAlt: "Fusion efficient score submission: tablet scoring interface",
  },
];
