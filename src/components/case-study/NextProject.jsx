import { projects } from "../../data/projects.js";

const basename = (path) =>
  (path || "").split("?")[0].split("#")[0].replace(/\/+$/, "").split("/").pop();

export const getNextProject = () => {
  const navigable = projects.filter(
    (project) =>
      project.href && project.isNavigable !== false && project.includeInNextProject !== false
  );
  const currentFile = basename(window.location.pathname);
  const currentIndex = navigable.findIndex((project) => basename(project.href) === currentFile);
  return currentIndex === -1 ? null : navigable[(currentIndex + 1) % navigable.length];
};

export function NextProject() {
  const project = getNextProject();
  if (!project) return null;

  const logoClass = project.logoClass
    ? ` ${project.logoClass.replace("work-card__logo", "next-project__logo")}`
    : "";

  return (
    <a
      className="next-project next-project--editorial"
      href={project.href}
      aria-label={`Next project: ${project.title}${project.company ? `, ${project.company}` : ""}`}
      style={{
        ...(project.headerImage && { "--next-project-hero-image": `url("${project.headerImage}")` }),
        ...(project.headerColor && { "--next-project-hero-color": project.headerColor }),
      }}
    >
      <span className="next-project__hero-bg" aria-hidden="true" />
      <span className="next-project__scrim" aria-hidden="true" />
      <span className="next-project__editorial">
        <span className="next-project__content">
          <span className="next-project__label">Next project</span>
          <strong className="next-project__title">{project.title}</strong>
          <span className="next-project__meta">
            {project.logo && (
              <img
                className={`next-project__logo${logoClass}`}
                src={project.logo}
                alt=""
                width="32"
                height="32"
                loading="lazy"
                decoding="async"
              />
            )}
            {project.company && <span className="next-project__company">{project.company}</span>}
          </span>
        </span>
        <span className="next-project__arrow" aria-hidden="true">
          →
        </span>
      </span>
    </a>
  );
}
