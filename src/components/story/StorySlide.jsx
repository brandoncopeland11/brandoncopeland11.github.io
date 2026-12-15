import { useEffect, useState } from "react";
import { experience } from "../../data/experience.js";

const COUNT_UP_MS = 900;

const parseStatValue = (value) => {
  const match = String(value).match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  return { prefix: match[1], number: Number(match[2]), suffix: match[3] };
};

/** Animated pieces stagger in document order, so each call takes the next index. */
const createStagger = () => {
  let index = 0;
  return (style = {}) => ({
    "data-story-animate": true,
    style: { ...style, "--story-i": index++ },
  });
};

function StatValue({ value, runKey, reducedMotion }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseStatValue(value);
    if (runKey === null || !parsed || reducedMotion) {
      setDisplay(value);
      return;
    }

    let frame = null;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / COUNT_UP_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(`${parsed.prefix}${Math.round(parsed.number * eased)}${parsed.suffix}`);
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [value, runKey, reducedMotion]);

  return <dt className="story-stat__value">{display}</dt>;
}

function StoryLinks({ links = [], variant = "chips", stagger, onLinkClick }) {
  if (!links.length) return null;

  return (
    <div className={`story-links story-links--${variant}`} {...stagger()}>
      {links.map((link) => (
        <a
          key={link.href + link.label}
          className={`story-link${link.primary ? " story-link--primary" : ""}`}
          href={link.href}
          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          onClick={onLinkClick}
        >
          {link.iconPath ? (
            <svg className="story-link__logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d={link.iconPath} />
            </svg>
          ) : link.icon ? (
            <span className="material-symbols-rounded" aria-hidden="true">
              {link.icon}
            </span>
          ) : null}
          <span>{link.label}</span>
          {link.external && <span className="sr-only">(opens in a new tab)</span>}
          <span className="material-symbols-rounded story-link__arrow" aria-hidden="true">
            {link.external ? "arrow_outward" : "arrow_forward"}
          </span>
        </a>
      ))}
    </div>
  );
}

function StoryStats({ stats = [], stagger, runKey, reducedMotion }) {
  if (!stats.length) return null;

  return (
    <dl className={`story-stats story-stats--${stats.length}`}>
      {stats.map((stat, index) => (
        <div key={stat.label} className="story-stat" {...stagger({ "--story-stat-index": index })}>
          <StatValue value={stat.value} runKey={runKey} reducedMotion={reducedMotion} />
          <dd className="story-stat__label">{stat.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export function StorySlide({
  slide,
  index,
  isActive,
  isNearby,
  runKey,
  reducedMotion,
  onLinkClick,
  onReplay,
}) {
  const headingId = `story-slide-${slide.id}-title`;
  const statsRunKey = isActive ? runKey : null;
  const stagger = createStagger();
  const hasVisual = ["intro", "outro", "timeline", "case"].includes(slide.kind);

  const copy = (
    <div className="story-slide__copy">
      <p className="story-slide__kicker" {...stagger()}>
        {slide.logo && (
          <img className="story-slide__logo" src={slide.logo} alt="" width="20" height="20" decoding="async" />
        )}
        <span>{slide.kicker}</span>
      </p>
      <h2 className="story-slide__title" id={headingId} {...stagger()}>
        {slide.title}
      </h2>
      {slide.body && (
        <p className="story-slide__body" {...stagger()}>
          {slide.body}
        </p>
      )}

      {slide.kind === "intro" && (
        <p className="story-slide__hint" {...stagger()}>
          <span className="material-symbols-rounded" aria-hidden="true">
            touch_app
          </span>
          Tap or use arrow keys to move, hold to pause.
        </p>
      )}

      {(slide.kind === "stats" || slide.kind === "case") && (
        <StoryStats
          stats={slide.stats}
          stagger={stagger}
          runKey={statsRunKey}
          reducedMotion={reducedMotion}
        />
      )}

      {slide.kind === "pillars" && (
        <ul className="story-pillars">
          {slide.pillars.map((pillar) => (
            <li key={pillar.title} className="story-pillar" {...stagger()}>
              <span className="material-symbols-rounded story-pillar__icon" aria-hidden="true">
                {pillar.icon}
              </span>
              <span className="story-pillar__copy">
                <strong>{pillar.title}</strong>
                <span>{pillar.body}</span>
              </span>
            </li>
          ))}
        </ul>
      )}

      {slide.kind === "case" && slide.quote && (
        <blockquote className="story-quote" {...stagger()}>
          "{slide.quote}"
        </blockquote>
      )}
      {slide.kind === "case" && (
        <StoryLinks links={slide.links} stagger={stagger} onLinkClick={onLinkClick} />
      )}

      {slide.kind === "outro" && (
        <>
          <StoryLinks links={slide.links} variant="actions" stagger={stagger} onLinkClick={onLinkClick} />
          <button className="story-replay" type="button" {...stagger()} onClick={onReplay}>
            <span className="material-symbols-rounded" aria-hidden="true">
              replay
            </span>
            Watch again
          </button>
        </>
      )}
    </div>
  );

  let visual = null;
  if (slide.kind === "intro" || slide.kind === "outro") {
    visual = (
      <div className="story-portrait" {...stagger()}>
        <span className="story-portrait__ring" aria-hidden="true" />
        <img src={slide.photo} alt="Portrait of Brandon Copeland" width="320" height="400" decoding="async" />
      </div>
    );
  }
  if (slide.kind === "timeline") {
    visual = (
      <ol className="story-timeline">
        {experience.map((item, i) => (
          <li
            key={item.company}
            className={`story-timeline__item${i === 0 ? " is-current" : ""}`}
            {...stagger()}
          >
            <span className="story-timeline__logo">
              <img src={item.logo} alt="" width="28" height="28" decoding="async" />
            </span>
            <span className="story-timeline__copy">
              <strong>{item.company}</strong>
              <span>{item.role}</span>
            </span>
            <span className="story-timeline__years">{item.years}</span>
          </li>
        ))}
      </ol>
    );
  }
  if (slide.kind === "case") {
    visual = (
      <figure className="story-visual" {...stagger()}>
        <img src={slide.image} alt={slide.imageAlt} decoding="async" loading={isNearby ? "eager" : "lazy"} />
      </figure>
    );
  }

  return (
    <section
      className={[
        "story-slide",
        `story-slide--${slide.kind}`,
        hasVisual && "story-slide--has-visual",
        isActive && "is-active",
      ]
        .filter(Boolean)
        .join(" ")}
      data-story-slide={index}
      aria-labelledby={headingId}
      aria-roledescription="slide"
      aria-hidden={!isActive}
      inert={!isActive}
    >
      {copy}
      {visual && <div className="story-slide__visual">{visual}</div>}
    </section>
  );
}
