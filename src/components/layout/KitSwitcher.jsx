import { Menu } from "@base-ui/react/menu";
import { KITS, setKit, useKit } from "../../app/kit.js";

/** Floating picker for comparing UI kit styles on the exploration branch. */
export function KitSwitcher() {
  const kit = useKit();
  const current = KITS.find((option) => option.id === kit);

  return (
    <div className="kit-switcher">
      <Menu.Root>
        <Menu.Trigger className="kit-switcher__trigger" aria-label={`Style: ${current.label}. Change style`}>
          <span className="material-symbols-outlined" aria-hidden="true">
            palette
          </span>
          <span className="kit-switcher__current">{current.label}</span>
          <span className="material-symbols-outlined kit-switcher__caret" aria-hidden="true">
            expand_less
          </span>
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className="kit-switcher__positioner" side="top" align="start" sideOffset={8}>
            <Menu.Popup className="kit-switcher__popup">
              <Menu.RadioGroup value={kit} onValueChange={setKit}>
                <Menu.GroupLabel className="kit-switcher__label">UI kit style</Menu.GroupLabel>
                {KITS.map((option) => (
                  <Menu.RadioItem
                    key={option.id}
                    value={option.id}
                    className="kit-switcher__item"
                    closeOnClick
                  >
                    <Menu.RadioItemIndicator className="kit-switcher__check">
                      <span className="material-symbols-outlined" aria-hidden="true">
                        check
                      </span>
                    </Menu.RadioItemIndicator>
                    <span className="kit-switcher__item-label">{option.label}</span>
                    <span className="kit-switcher__item-note">{option.note}</span>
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
