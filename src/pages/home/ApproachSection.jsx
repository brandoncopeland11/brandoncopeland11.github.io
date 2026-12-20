import { aiIntro, aiPractices, approachIntro, approachPrinciples } from "../../data/approach.js";
import { DesignFlight } from "./DesignFlight.jsx";

const owningPractice = aiPractices.find((item) => item.title === "Owning the output");
const supportingPractices = aiPractices.filter((item) => item.title !== "Owning the output");

export function ApproachSection() {
  return (
    <section id="approach" className="section section--approach" aria-labelledby="approach-heading">
      <div className="container">
        <header className="section-header section-header--split">
          <h2 id="approach-heading">How I approach design</h2>
          <p>{approachIntro}</p>
        </header>
        <div className="approach-bento">
          <div className="approach-bento__principles">
            {approachPrinciples.map((principle) => (
              <article key={principle.title} className="approach-bento__tile">
                <span className="material-symbols-rounded approach-bento__icon" aria-hidden="true">
                  {principle.icon}
                </span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
          <DesignFlight />
          <article className="approach-bento__tile approach-bento__tile--ai" aria-labelledby="ai-heading">
            <div>
              <span className="material-symbols-rounded approach-bento__icon" aria-hidden="true">
                auto_awesome
              </span>
              <h3 id="ai-heading">How I work with AI</h3>
              <p>{aiIntro}</p>
            </div>
            <ul className="approach-bento__ai-list">
              {supportingPractices.map((item) => (
                <li key={item.title}>
                  <span className="material-symbols-rounded approach-bento__ai-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
              {owningPractice && (
                <li className="approach-bento__ai-own">
                  <span className="material-symbols-rounded approach-bento__ai-icon" aria-hidden="true">
                    {owningPractice.icon}
                  </span>
                  <div>
                    <h4>{owningPractice.title}</h4>
                    <p>{owningPractice.body}</p>
                  </div>
                </li>
              )}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
