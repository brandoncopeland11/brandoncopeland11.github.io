import { Fragment } from "react";
import { projects } from "../../data/projects.js";

// The grid layout is kept for local reference only: open the dev server with ?view=grid.
const isGridView =
  import.meta.env.DEV && new URLSearchParams(window.location.search).get("view") === "grid";

function WorkCardMedia({ project }) {
  const imageAlt = project.imageAlt || project.title;
  const positionClass = project.imagePosition ? ` work-card__image--${project.imagePosition}` : "";
  const placeholderLabel = Object.hasOwn(project, "placeholderLabel")
    ? project.placeholderLabel
    : project.title;

  if (!project.image) {
    return placeholderLabel ? <span className="placeholder-label">{placeholderLabel}</span> : null;
  }

  if (!project.imageHover) {
    return (
      <img
        className={`work-card__image${positionClass}`}
        src={project.image}
        alt={imageAlt}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div className="work-card__images">
      <img
        className={`work-card__image work-card__image--default${positionClass}`}
        src={project.image}
        alt={imageAlt}
        loading="lazy"
        decoding="async"
      />
      <img
        className={`work-card__image work-card__image--hover${positionClass}`}
        src={project.imageHover}
        alt=""
        loading="eager"
        decoding="async"
      />
    </div>
  );
}

function WorkCard({ project }) {
  const isClickable = Boolean(project.href && project.isNavigable !== false);
  const CardTag = isClickable ? "a" : "div";
  const tags = [project.company, project.role, project.focus].filter(Boolean);
  const linkProps = isClickable
    ? {
        href: project.href,
        ...(project.openInNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {}),
      }
    : {};

  return (
    <CardTag className={`work-card${isClickable ? "" : " work-card--disabled"}`} {...linkProps}>
      <div className="work-card__media">
        <WorkCardMedia project={project} />
        {project.featured && (
          <span className="work-card__badge">
            <span className="material-symbols-rounded" aria-hidden="true">
              star
            </span>
            Featured
          </span>
        )}
      </div>
      <div className="work-card__body">
        {project.logo && (
          <img
            className={`work-card__logo${project.logoClass ? ` ${project.logoClass}` : ""}`}
            src={project.logo}
            alt=""
            width="28"
            height="28"
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="work-card__copy">
          <h3 className="work-card__title">
            {project.title}
            {project.openInNewTab && <span className="sr-only">(opens in a new tab)</span>}
          </h3>
          {tags.length > 0 && (
            <p className="work-card__meta">
              {tags.map((tag, index) => (
                <Fragment key={tag}>
                  {index > 0 && (
                    <span className="work-card__meta-sep" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span>{tag}</span>
                </Fragment>
              ))}
            </p>
          )}
          {project.description && <p className="work-card__description">{project.description}</p>}
          {isClickable && (
            <span className="work-card__cta">
              <span className="work-card__cta-label" aria-hidden="true">
                {project.openInNewTab ? (
                  <>
                    <img
                      className="work-card__cta-logo"
                      src="https://cdn.simpleicons.org/dribbble"
                      alt=""
                      width="16"
                      height="16"
                    />
                    Read on Dribbble ↗
                  </>
                ) : (
                  "Read case study →"
                )}
              </span>
              {project.readTime && <span className="work-card__read-time">{project.readTime}</span>}
            </span>
          )}
        </div>
        {project.openInNewTab && (
          <span className="material-symbols-rounded work-card__external-icon" aria-hidden="true">
            arrow_outward
          </span>
        )}
      </div>
    </CardTag>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="section section--work" aria-labelledby="work-heading">
      <div className="container">
        <header className="section-header">
          <h2 id="work-heading">Work</h2>
        </header>

        <div className="work-stack">
          <div className="work-view">
            <ul
              className={`work-masonry${isGridView ? "" : " work-masonry--list"}`}
              id="work-masonry"
              aria-label="Case studies"
            >
              {projects.map((project) => (
                <li
                  key={project.title}
                  className={`work-masonry__item work-masonry__item--${project.size}`}
                >
                  <WorkCard project={project} />
                </li>
              ))}
            </ul>
          </div>

          <a
            className="design-samples-link"
            href="https://dribbble.com/brandoncopeland_/shots"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="design-samples-link__logo"
              src="https://cdn.simpleicons.org/dribbble"
              alt=""
              width="20"
              height="20"
              loading="lazy"
              decoding="async"
            />
            <span>See more design samples</span>
            <span className="design-samples-link__arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
