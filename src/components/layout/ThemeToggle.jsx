import { setTheme, useTheme } from "../../app/theme.js";

export function ThemeToggle() {
  const theme = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      className="theme-button"
      type="button"
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
      onClick={() => setTheme(nextTheme)}
    >
      <span className="material-symbols-outlined" aria-hidden="true">
        {nextTheme === "dark" ? "dark_mode" : "light_mode"}
      </span>
    </button>
  );
}
