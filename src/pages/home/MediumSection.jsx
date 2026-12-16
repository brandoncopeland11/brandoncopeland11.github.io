import { MEDIUM_PROFILE_URL, getLatestPost } from "../../data/writing.js";

const MEDIUM_PATH =
  "M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12Zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42ZM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12Z";

const EXTERNAL_LINK = { target: "_blank", rel: "noopener noreferrer" };

const formatDate = (isoDate) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export function MediumSection() {
  const post = getLatestPost();

  return (
    <section id="writing" className="section section--medium" aria-labelledby="medium-heading">
      <div className="container medium-bar">
        <div className="medium-bar__intro">
          <span className="medium-bar__logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d={MEDIUM_PATH} />
            </svg>
          </span>
          <h2 id="medium-heading" className="medium-bar__heading">
            Thinking out loud
          </h2>
        </div>

        {post ? (
          <a className="medium-bar__post" href={post.url} {...EXTERNAL_LINK}>
            <span className="medium-bar__meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true"> · </span>
              {post.readTime}
            </span>
            <span className="medium-bar__title">{post.title}</span>
            {post.excerpt && <span className="medium-bar__excerpt">{post.excerpt}</span>}
          </a>
        ) : (
          <div className="medium-bar__post medium-bar__post--empty">
            <span className="medium-bar__badge">Coming soon</span>
            <span className="medium-bar__title">First posts are in the works</span>
            <span className="medium-bar__excerpt">
              I'm writing about research, design systems, and prototyping with AI. Follow along on
              Medium to catch them first.
            </span>
          </div>
        )}

        <a className="hero-actions__secondary medium-bar__cta" href={MEDIUM_PROFILE_URL} {...EXTERNAL_LINK}>
          {post ? "Read more on Medium" : "Follow on Medium"}
          <span className="material-symbols-outlined medium-bar__cta-icon" aria-hidden="true">
            arrow_outward
          </span>
        </a>
      </div>
    </section>
  );
}
