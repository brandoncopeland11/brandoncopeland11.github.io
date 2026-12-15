import { useSyncExternalStore } from "react";
import { Menu } from "@base-ui/react/menu";

const BACKGROUNDS = [
  { id: "glow", label: "Blue glow", note: "Current, animated" },
  { id: "graph", label: "Graph paper", note: "Gray grid, no color" },
  { id: "graph-blue", label: "Blue grid", note: "Grid lines in light blue" },
  { id: "graph-spotlight", label: "Grid + spotlight", note: "Blue grid, blue wash from the top" },
  { id: "graph-blueprint", label: "Blueprint", note: "Fine and bold blue lines" },
  { id: "graph-corners", label: "Grid + corners", note: "Blue and indigo corner tints" },
  { id: "graph-cells", label: "Grid + squares", note: "A few squares filled in blue" },
];

const STORAGE_KEY = "heroBg";
const rootEl = document.documentElement;
const listeners = new Set();
const isBackground = (id) => BACKGROUNDS.some((option) => option.id === id);

const applyBackground = (id) => {
  if (id === "glow") delete rootEl.dataset.heroBg;
  else rootEl.dataset.heroBg = id;
};

try {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (isBackground(stored)) applyBackground(stored);
} catch {
  // Falls back to the default glow.
}

const getBackground = () => rootEl.dataset.heroBg ?? "glow";

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const setBackground = (id) => {
  if (!isBackground(id)) return;
  applyBackground(id);
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // Choice still applies for this visit.
  }
  listeners.forEach((listener) => listener());
};

/** Temporary picker for comparing hero and story backgrounds. */
export function BackgroundPicker() {
  const background = useSyncExternalStore(subscribe, getBackground);
  const current = BACKGROUNDS.find((option) => option.id === background) ?? BACKGROUNDS[0];

  return (
    <div className="bg-picker">
      <Menu.Root>
        <Menu.Trigger className="bg-picker__trigger" aria-label={`Background: ${current.label}. Change background`}>
          <span className="material-symbols-outlined" aria-hidden="true">
            gradient
          </span>
          <span>{current.label}</span>
          <span className="material-symbols-outlined bg-picker__caret" aria-hidden="true">
            expand_less
          </span>
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className="bg-picker__positioner" side="top" align="start" sideOffset={8}>
            <Menu.Popup className="bg-picker__popup">
              <Menu.RadioGroup value={background} onValueChange={setBackground}>
                <Menu.GroupLabel className="bg-picker__label">Hero and story background</Menu.GroupLabel>
                {BACKGROUNDS.map((option) => (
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
