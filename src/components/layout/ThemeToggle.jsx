import { setTheme, useTheme } from "../../app/theme.js";

export function ThemeToggle({ variant }) {
  const theme = useTheme();

  return (
    <button
      className={`theme-toggle theme-toggle--${variant}`}
      type="button"
      data-active-theme={theme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <span className="theme-toggle__option theme-toggle__option--light" aria-hidden="true">
        <span className="material-symbols-outlined">light_mode</span>
      </span>
      <span className="theme-toggle__option theme-toggle__option--dark" aria-hidden="true">
        <span className="material-symbols-outlined">dark_mode</span>
      </span>
    </button>
  );
}

export function ThemeSwitcher() {
  return (
    <aside className="theme-switcher" aria-label="Theme">
      <ThemeToggle variant="fixed" />
    </aside>
  );
}
