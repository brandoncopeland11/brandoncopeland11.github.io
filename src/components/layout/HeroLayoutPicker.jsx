import { useSyncExternalStore } from "react";
import { Menu } from "@base-ui/react/menu";

const LAYOUTS = [
  { id: "centered", label: "Centered", note: "Current layout" },
  { id: "name", label: "Name first", note: "Big name and square buttons, like devonsa.work" },
  { id: "left", label: "Left aligned", note: "Headline, intro, and buttons on the left" },
  { id: "split", label: "Split", note: "Headline left, intro and buttons right" },
];

const STORAGE_KEY = "heroVariant";
const rootEl = document.documentElement;
const listeners = new Set();
const isLayout = (id) => LAYOUTS.some((option) => option.id === id);

try {
  const stored = localStorage.getItem(STORAGE_KEY);
  rootEl.dataset.heroVariant = isLayout(stored) ? stored : "centered";
} catch {
  rootEl.dataset.heroVariant = "centered";
}

const getLayout = () => rootEl.dataset.heroVariant;

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const setLayout = (id) => {
  if (!isLayout(id)) return;
  rootEl.dataset.heroVariant = id;
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // Choice still applies for this visit.
  }
  listeners.forEach((listener) => listener());
};

export const useHeroLayout = () => useSyncExternalStore(subscribe, getLayout);

/** Temporary picker for comparing hero text and button layouts. */
export function HeroLayoutPicker() {
  const layout = useHeroLayout();
  const current = LAYOUTS.find((option) => option.id === layout) ?? LAYOUTS[0];

  return (
    <div className="bg-picker">
      <Menu.Root>
        <Menu.Trigger className="bg-picker__trigger" aria-label={`Hero layout: ${current.label}. Change layout`}>
          <span className="material-symbols-outlined" aria-hidden="true">
            view_quilt
          </span>
          <span>{current.label}</span>
          <span className="material-symbols-outlined bg-picker__caret" aria-hidden="true">
            expand_less
          </span>
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className="bg-picker__positioner" side="top" align="start" sideOffset={8}>
            <Menu.Popup className="bg-picker__popup">
              <Menu.RadioGroup value={layout} onValueChange={setLayout}>
                <Menu.GroupLabel className="bg-picker__label">Hero layout</Menu.GroupLabel>
                {LAYOUTS.map((option) => (
                  <Menu.RadioItem key={option.id} value={option.id} className="bg-picker__item" closeOnClick>
                    <Menu.RadioItemIndicator className="bg-picker__check">
                      <span className="material-symbols-outlined" aria-hidden="true">
                        check
                      </span>
                    </Menu.RadioItemIndicator>
                    <span className="bg-picker__item-label">{option.label}</span>
                    <span className="bg-picker__item-note">{option.note}</span>
                  </Menu.RadioItem>
                ))}
              </Menu.RadioGroup>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  );
}
