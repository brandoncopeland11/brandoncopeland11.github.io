import { useSyncExternalStore } from "react";

const rootEl = document.documentElement;
const listeners = new Set();

const getStoredTheme = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

const storeTheme = (theme) => {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Theme still changes for this visit if storage is unavailable.
  }
};

rootEl.dataset.theme = getStoredTheme() || "dark";

const getTheme = () => rootEl.dataset.theme;

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const setTheme = (theme) => {
  rootEl.dataset.theme = theme;
  storeTheme(theme);
  listeners.forEach((listener) => listener());
};

export const useTheme = () => useSyncExternalStore(subscribe, getTheme);
