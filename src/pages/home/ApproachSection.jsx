import { approachIntro, approachPrinciples } from "../../data/approach.js";

export function ApproachSection() {
  return (
    <section id="approach" className="section section--approach" aria-labelledby="approach-heading">
      <div className="container">
        <header className="section-header">
          <h2 id="approach-heading">Approach</h2>
          <p>{approachIntro}</p>
        </header>
        <ul className="approach-list">
          {approachPrinciples.map((principle) => (
            <li key={principle.title} className="approach-card">
              <span className="material-symbols-rounded approach-card__icon" aria-hidden="true">
                {principle.icon}
              </span>
              <h3 className="approach-card__title">{principle.title}</h3>
              <p className="approach-card__body">{principle.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
