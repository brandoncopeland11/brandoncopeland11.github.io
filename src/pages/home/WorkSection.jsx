import { Fragment } from "react";
import { projects } from "../../data/projects.js";

const orderedProjects = [...projects].sort(
  (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
);

/**
 * Asymmetric masonry for non-featured cards.
 * Always ends with a 3-up bottom row when there are at least 3 cards;
 * leftovers above use large/narrow (or full if only one).
 */
function getNonFeaturedSizes(count) {
  if (count <= 0) return [];
  if (count === 1) return ["full"];
  if (count === 2) return ["md", "md"];
  if (count === 3) return ["third", "third", "third"];

  const aboveCount = count - 3;
  const above =
    aboveCount === 1 ? ["full"] : aboveCount === 2 ? ["md", "md"] : ["md", "md", "full"].slice(0, aboveCount);

  return [...above, "third", "third", "third"];
}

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
        {project.featured && <span className="work-card__badge">Featured</span>}
      </div>
      <div className="work-card__body">
        <div className="work-card__copy">
          <div className="work-card__outcome-head">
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
          </div>
          <h3
            className={`work-card__title${project.cardTitleLines ? " work-card__title--split" : ""}`}
          >
            {project.cardTitleLines
              ? project.cardTitleLines.map((line, index) => (
                  <Fragment key={line}>
                    {index > 0 && " "}
                    <span className="work-card__title-line">{line}</span>
                  </Fragment>
                ))
              : project.title}
            {project.openInNewTab && <span className="sr-only">(opens in a new tab)</span>}
          </h3>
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
      </div>
    </CardTag>
  );
}

export function WorkSection() {
  const nonFeaturedSizes = getNonFeaturedSizes(
    orderedProjects.filter((project) => !project.featured).length
  );

  const masonryItems = orderedProjects.map((project, index) => {
    const nonFeaturedIndex = orderedProjects
      .slice(0, index)
      .filter((item) => !item.featured).length;

    return {
      project,
      size: project.featured ? "featured" : nonFeaturedSizes[nonFeaturedIndex] || "lg",
    };
  });

  return (
    <section id="work" className="section section--work" aria-labelledby="work-heading">
      <div className="container">
        <header className="section-header">
          <h2 id="work-heading">Work</h2>
        </header>

        <div className="work-stack">
          <div className="work-view">
            <ul className="work-masonry" id="work-masonry" aria-label="Case studies">
              {masonryItems.map(({ project, size }) => (
                <li
                  key={project.id || project.title}
                  className={`work-masonry__item work-masonry__item--${size}`}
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
            <span>See more of my work on Dribbble</span>
            <span className="design-samples-link__arrow" aria-hidden="true">
              ↗
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
