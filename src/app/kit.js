import { useSyncExternalStore } from "react";

export const KITS = [
  { id: "original", label: "Original", note: "Current look" },
  { id: "shadcn", label: "shadcn/ui", note: "Neutral zinc, Geist" },
  { id: "carbon", label: "IBM Carbon", note: "Square, IBM Plex" },
  { id: "apple", label: "Apple HIG", note: "SF Pro, soft surfaces" },
];

const STORAGE_KEY = "kit";
const rootEl = document.documentElement;
const listeners = new Set();
const isKit = (id) => KITS.some((kit) => kit.id === id);

const storeKit = (kit) => {
  try {
    localStorage.setItem(STORAGE_KEY, kit);
  } catch {
    // Kit still changes for this visit if storage is unavailable.
  }
};

const getKit = () => (isKit(rootEl.dataset.kit) ? rootEl.dataset.kit : "original");

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const setKit = (kit) => {
  if (!isKit(kit)) return;
  rootEl.dataset.kit = kit;
  storeKit(kit);

  const url = new URL(window.location.href);
  if (url.searchParams.has(STORAGE_KEY)) {
    url.searchParams.delete(STORAGE_KEY);
    window.history.replaceState(window.history.state, "", url);
  }

  listeners.forEach((listener) => listener());
};

export const useKit = () => useSyncExternalStore(subscribe, getKit);
