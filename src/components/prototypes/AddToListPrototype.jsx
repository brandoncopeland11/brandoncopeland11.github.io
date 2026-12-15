import { Fragment, useRef, useState } from "react";
import { prefersReducedMotion } from "../../hooks/useMediaQuery.js";
import { DevicePrototype, PROTOTYPE_ASSETS, useToast } from "./DevicePrototype.jsx";

const ASSETS = PROTOTYPE_ASSETS.addToList;

const FLY_FADE_MS = 280;
const FLY_HOVER_MS = 1200;
const FLY_SHRINK_MS = 360;
const FLY_HOVER_GAP_PX = 8;
const FLY_DURATION_MS = FLY_FADE_MS + FLY_HOVER_MS + FLY_SHRINK_MS;

const FARM_BOY = { name: "Farm Boy", logo: `${ASSETS}/logo-farmboy.png` };
const OMEGA_3_EGGS = {
  name: "Burnbrae Farms Omega-3 Eggs",
  title: "Burnbrae Farms Omega-3 Eggs",
  image: { src: `${ASSETS}/thumb-farmboy.png`, width: 80, height: 88, modifier: "tall" },
  save: "SAVE $0.71 - $1.41",
  price: "$5.88",
  unit: "/pkg",
  until: "Until Wednesday",
};

const CARDS = [
  { id: "farmboy", store: FARM_BOY, item: OMEGA_3_EGGS },
  {
    id: "nofrills",
    store: { name: "No Frills", logo: `${ASSETS}/logo-nofrills.svg`, modifier: "nofrills" },
    item: {
      name: "Rowe Farms Green Valley Eggs",
      title: "Rowe Farms, Green Valley Eggs Size Large Free Run Brown",
      image: { src: `${ASSETS}/thumb-nofrills.png`, width: 80, height: 80 },
      price: "$6.98",
      unit: "ea",
      until: "Until Wednesday",
    },
  },
  {
    id: "loblaws",
    store: {
      name: "Loblaws",
      logo: `${ASSETS}/logo-loblaws.png`,
      address: "3040 Wonderland Road South",
    },
    item: {
      name: "Burnbrae Farms Naturegg Omega Plus Eggs",
      title: "Burnbrae Farms, Naturegg Omega Plus Solar Free Range Eggs, Large",
      image: { src: `${ASSETS}/thumb-loblaws.png`, width: 96, height: 80, modifier: "wide" },
      price: "$6.99",
      unit: "ea",
    },
  },
  { id: "farmboy-compact", store: FARM_BOY, item: OMEGA_3_EGGS, compact: true },
];

const TABS = [
  { label: "Browse", icon: "tab-browse.svg" },
  { label: "Search", icon: "tab-search.svg", isActive: true },
  { label: "Lists", icon: "tab-lists.svg", isLists: true },
];

function QtyIcon({ src, hidden = false }) {
  return (
    <span className="add-to-list-qty__icon" aria-hidden="true" hidden={hidden}>
      <img src={src} alt="" width="20" height="20" decoding="async" />
    </span>
  );
}

function AddToListCard({ card, qty, onAdd, onDecrease, onIncrease, onOpen }) {
  const { store, item, compact } = card;
  const isInList = qty > 0;
  const showTrash = qty <= 1;

  return (
    <section
      className={`add-to-list-card${compact ? " add-to-list-card--compact" : ""}`}
      data-atl-state={isInList ? "quantity" : "add"}
    >
      <header className="add-to-list-card__header">
        <div className="add-to-list-store__brand">
          <span
            className={`add-to-list-store__logo${store.modifier ? ` add-to-list-store__logo--${store.modifier}` : ""}`}
          >
            <img src={store.logo} alt="" width="19" height="20" decoding="async" />
          </span>
          {store.address ? (
            <div className="add-to-list-store__meta">
              <p className="add-to-list-store__name">{store.name}</p>
              <p className="add-to-list-store__address">{store.address}</p>
            </div>
          ) : (
            <p className="add-to-list-store__name">{store.name}</p>
          )}
        </div>
        <button
          className={`add-to-list-action add-to-list-action--add${compact ? " add-to-list-action--compact" : ""}`}
          type="button"
          hidden={isInList}
          aria-pressed="false"
          aria-label={`Add ${item.name} to list`}
          onClick={onAdd}
        >
          <span className="add-to-list-action__icon" aria-hidden="true">
            <img
              src={`${ASSETS}/${compact ? "add-icon-sm.svg" : "add-icon.svg"}`}
              alt=""
              width={compact ? 16 : 20}
              height={compact ? 16 : 20}
              decoding="async"
            />
          </span>{" "}
          <span className="add-to-list-action__label">Add to list</span>
        </button>
        <div className="add-to-list-qty" hidden={!isInList}>
          <button
            className="add-to-list-qty__btn"
            type="button"
            aria-label={showTrash ? `Remove ${item.name} from list` : `Decrease quantity of ${item.name}`}
            onClick={onDecrease}
          >
            <QtyIcon src={`${ASSETS}/icon-trash.svg`} hidden={!showTrash} />{" "}
            <QtyIcon src={`${ASSETS}/icon-minus-qty.svg`} hidden={showTrash} />
          </button>{" "}
          <span className="add-to-list-qty__value">{Math.max(qty, 1)}</span>{" "}
          <button
            className="add-to-list-qty__btn"
            type="button"
            aria-label={`Increase quantity of ${item.name}`}
            onClick={onIncrease}
          >
            <QtyIcon src={`${ASSETS}/icon-plus-qty.svg`} />
          </button>
        </div>
      </header>
      <div className="add-to-list-card__divider" aria-hidden="true" />
      <article className="add-to-list-item" onClick={onOpen}>
        <img
          className={`add-to-list-item__image${item.image.modifier ? ` add-to-list-item__image--${item.image.modifier}` : ""}`}
          src={item.image.src}
          alt=""
          width={item.image.width}
          height={item.image.height}
          decoding="async"
        />
        <div className="add-to-list-item__copy">
          <p className="add-to-list-item__name">{item.title}</p>
          {item.save && <p className="add-to-list-item__save">{item.save}</p>}
          <p className="add-to-list-item__price">
            {item.price} <span>{item.unit}</span>
          </p>
          {item.until && <p className="add-to-list-item__until">{item.until}</p>}
        </div>
      </article>
    </section>
  );
}

export function AddToListPrototype() {
  const { toast, showToast } = useToast();
  const [quantities, setQuantities] = useState(() => CARDS.map(() => 0));
  const [badgeCount, setBadgeCount] = useState(0);
  const listCountRef = useRef(0);
  const shellRef = useRef(null);
  const flyRef = useRef(null);
  const listsTabRef = useRef(null);
  const listsIconRef = useRef(null);
  const flyAnimationRef = useRef(null);

  const changeQuantity = (index, delta) =>
    setQuantities((current) =>
      current.map((value, i) => (i === index ? Math.max(0, value + delta) : value))
    );

  const showBadge = ({ pop = false } = {}) => {
    const listsTab = listsTabRef.current;
    setBadgeCount(listCountRef.current);

    if (listCountRef.current <= 0) {
      listsTab.classList.remove("is-catching");
      return;
    }
    if (pop) {
      listsTab.classList.remove("is-catching");
      void listsTab.offsetWidth;
      listsTab.classList.add("is-catching");
    }
  };

  const playFly = () => {
    const shell = shellRef.current;
    const fly = flyRef.current;
    const listsIcon = listsIconRef.current;

    if (prefersReducedMotion()) {
      showBadge({ pop: true });
      return;
    }

    const shellRect = shell.getBoundingClientRect();
    const targetRect = listsIcon.getBoundingClientRect();
    const flyWidth = fly.offsetWidth || 80;
    const flyHeight = fly.offsetHeight || 48;
    const hoverX = targetRect.left - shellRect.left + targetRect.width / 2 - flyWidth / 2;
    const hoverY = targetRect.top - shellRect.top - flyHeight - FLY_HOVER_GAP_PX;
    const endY = targetRect.top - shellRect.top + targetRect.height / 2 - flyHeight / 2;

    fly.style.left = `${hoverX}px`;
    fly.style.top = `${hoverY}px`;

    flyAnimationRef.current?.cancel();
    fly.getAnimations().forEach((animation) => animation.cancel());

    const fadeEnd = FLY_FADE_MS / FLY_DURATION_MS;
    const hoverEnd = (FLY_FADE_MS + FLY_HOVER_MS) / FLY_DURATION_MS;
    const resting = "translate3d(0, 0, 0) scale(1)";

    flyAnimationRef.current = fly.animate(
      [
        { opacity: 0, transform: resting, offset: 0, easing: "ease-out" },
        { opacity: 1, transform: resting, offset: fadeEnd, easing: "linear" },
        { opacity: 1, transform: resting, offset: hoverEnd, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
        { opacity: 0, transform: `translate3d(0, ${endY - hoverY}px, 0) scale(0.16)`, offset: 1 },
      ],
      { duration: FLY_DURATION_MS, fill: "forwards" }
    );

    flyAnimationRef.current.finished
      .then(() => {
        showBadge({ pop: true });
        listsTabRef.current.animate(
          [{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }],
          { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        );
      })
      .catch(() => showBadge({ pop: true }));
  };

  const handleAdd = (index) => {
    changeQuantity(index, 1);
    listCountRef.current += 1;
    playFly();
  };

  const handleDecrease = (index) => {
    changeQuantity(index, -1);
    listCountRef.current = Math.max(0, listCountRef.current - 1);
    showBadge();
  };

  const handleIncrease = (index) => {
    changeQuantity(index, 1);
    listCountRef.current += 1;
    showBadge({ pop: true });
  };

  return (
    <DevicePrototype kind="add-to-list" toast={toast}>
      <div
        ref={shellRef}
        className="add-to-list-shell"
        role="region"
        aria-label="Interactive add to list prototype. Add eggs from search results and adjust quantity."
      >
        <header className="add-to-list-nav">
          <div className="add-to-list-search__bar">
            <img
              className="add-to-list-search__icon"
              src={`${ASSETS}/search.svg`}
              alt=""
              width="16"
              height="16"
              decoding="async"
            />{" "}
            <span className="add-to-list-search__query">Eggs</span>{" "}
            <img
              className="add-to-list-search__clear"
              src={`${ASSETS}/clear.svg`}
              alt=""
              width="20"
              height="20"
              decoding="async"
            />
          </div>
          <div className="add-to-list-search__filters">
            <span className="add-to-list-chip">
              <img src={`${ASSETS}/filter.svg`} alt="" width="18" height="18" decoding="async" /> Filter
            </span>{" "}
            <span className="add-to-list-chip">
              <img src={`${ASSETS}/sort.svg`} alt="" width="18" height="18" decoding="async" /> Sort by
              Relevance
            </span>
          </div>
        </header>
        <div className="add-to-list-feed">
          <p className="add-to-list-section-label">Deals (30)</p>
          <div className="add-to-list-cards">
            {CARDS.map((card, index) => (
              <AddToListCard
                key={card.id}
                card={card}
                qty={quantities[index]}
                onAdd={() => handleAdd(index)}
                onDecrease={() => handleDecrease(index)}
                onIncrease={() => handleIncrease(index)}
                onOpen={() => showToast(`Opens ${card.item.name}`)}
              />
            ))}
          </div>
        </div>
        <div ref={flyRef} className="add-to-list-fly" aria-hidden="true">
          <img
            src={`${ASSETS}/product-fly-item.png`}
            alt=""
            width="80"
            height="48"
            decoding="async"
          />
        </div>
        <nav className="add-to-list-tabs" aria-label="App navigation">
          {TABS.map((tab, index) => (
            <Fragment key={tab.label}>
              {index > 0 && " "}
              <button
                ref={tab.isLists ? listsTabRef : undefined}
                className={`add-to-list-tabs__item${tab.isActive ? " is-active" : ""}`}
                type="button"
                aria-current={tab.isActive ? "page" : undefined}
                onClick={tab.isLists ? () => showToast("Opens your shopping list") : undefined}
              >
                <img
                  ref={tab.isLists ? listsIconRef : undefined}
                  src={`${ASSETS}/${tab.icon}`}
                  alt=""
                  width="24"
                  height="24"
                  decoding="async"
                />{" "}
                <span>{tab.label}</span>
                {tab.isLists && (
                  <>
                    {" "}
                    <span className="add-to-list-tabs__badge" hidden={badgeCount <= 0}>
                      {badgeCount}
                    </span>
                  </>
                )}
              </button>
            </Fragment>
          ))}
        </nav>
      </div>
    </DevicePrototype>
  );
}
