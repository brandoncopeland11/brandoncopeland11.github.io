import { useEffect, useState } from "react";
import { profile } from "../../data/profile.js";

const TITLE_ROTATE_MS = 4000;
const TITLE_TRANSITION_MS = 500;
const titles = [profile.navTitle, profile.status];

export function SiteLogo({ href }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState(null);

  useEffect(() => {
    let index = 0;
    let exitTimer = null;

    const intervalId = window.setInterval(() => {
      setExitingIndex(index);
      index = (index + 1) % titles.length;
      setActiveIndex(index);
      window.clearTimeout(exitTimer);
      exitTimer = window.setTimeout(() => setExitingIndex(null), TITLE_TRANSITION_MS);
    }, TITLE_ROTATE_MS);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(exitTimer);
    };
  }, []);

  return (
    <a
      className="site-nav__logo"
      href={href}
      aria-label={`${profile.name}, ${profile.navTitle}, ${profile.status}, home`}
    >
      <img
        className="site-nav__logo-photo"
        src={profile.photo}
        alt=""
        width="40"
        height="40"
        decoding="async"
      />
      <span className="site-nav__logo-text">
        <span className="site-nav__logo-name">{profile.name}</span>
        <span className="site-nav__logo-title">
          {titles.map((title, index) => (
            <span
              key={title}
              className={[
                "site-nav__logo-title-item",
                index === activeIndex && "is-active",
                index === exitingIndex && "is-exiting",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {title}
            </span>
          ))}
        </span>
      </span>
    </a>
  );
}
