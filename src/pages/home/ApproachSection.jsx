const PRINCIPLES = [
  {
    icon: "travel_explore",
    title: "Led by research",
    body: "I build products on research and pivot quickly when the signals change.",
  },
  {
    icon: "science",
    title: "Experiment to learn",
    body: "I test ideas early to learn fast, without compromising design standards or business goals. The learning never stops.",
  },
  {
    icon: "dashboard_customize",
    title: "Design the system",
    body: "I design the system as a whole, not just individual screens, so every page feels consistent.",
  },
  {
    icon: "groups",
    title: "Collaboration is key",
    body: "I work closely with my team to understand what we're building and where the limits are, keeping everyone aligned along the way.",
  },
];

export function ApproachSection() {
  return (
    <section id="approach" className="section section--approach" aria-labelledby="approach-heading">
      <div className="container">
        <header className="section-header">
          <h2 id="approach-heading">Approach</h2>
          <p>The design strategy I hold myself to on every project.</p>
        </header>
        <ul className="approach-list">
          {PRINCIPLES.map((principle) => (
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
