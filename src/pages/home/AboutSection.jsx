import { experience } from "../../data/experience.js";

const SKILLS = [
  { icon: "design_services", label: "Product design" },
  { icon: "web", label: "UX/UI design" },
  { icon: "person_search", label: "User testing & research" },
  { icon: "touch_app", label: "Prototyping" },
  { icon: "palette", label: "Visual design" },
  { icon: "devices", label: "Responsive design" },
  { icon: "insights", label: "Product strategy" },
  { icon: "lightbulb", label: "Design thinking" },
  { icon: "dashboard_customize", label: "Design systems" },
  { icon: "auto_awesome", label: "AI tooling" },
];

const TOOLS = [
  { label: "Figma", logo: "https://cdn.simpleicons.org/figma" },
  { label: "Claude", logo: "https://cdn.simpleicons.org/claude" },
  { label: "Cursor", logo: "https://cdn.simpleicons.org/cursor", modifier: "cursor" },
  { label: "Jira", logo: "https://cdn.simpleicons.org/jira" },
  { label: "Google Suite", logo: "https://cdn.simpleicons.org/google" },
  { label: "UserTesting.com", logo: "/assets/logos/usertesting.png" },
  { label: "Slack", logo: "/assets/logos/slack.svg" },
  { label: "Notion", logo: "/assets/logos/notion.svg", modifier: "notion" },
];

const formatExperienceYears = (item) => {
  if (item.years) return item.years;
  if (!item.start) return "";
  const end = item.current ? "Present" : item.end;
  return end ? `${item.start} - ${end}` : item.start;
};

function ExperienceCard({ item }) {
  const logoClass = item.logoClass
    ? ` ${item.logoClass.replace("experience-item__logo", "experience-card__logo")}`
    : "";

  return (
    <li className={`experience-card${item.highlighted ? " experience-card--highlighted" : ""}`}>
      <img
        className={`experience-card__logo${logoClass}`}
        src={item.logo}
        alt=""
        width="24"
        height="24"
        loading="lazy"
        decoding="async"
      />
      <div className="experience-card__body">
        <span className="experience-card__company">{item.company}</span>
        <span className="experience-card__role">{item.role}</span>
        <span className="experience-card__years">{formatExperienceYears(item)}</span>
      </div>
    </li>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section section--about" aria-label="About">
      <div className="container">
        <div className="about-layout">
          <div className="about-layout__media">
            <img
              src="/assets/profilepic.jpeg"
              alt="Portrait of Brandon Copeland"
              width="400"
              height="500"
              className="about-photo"
            />
          </div>
          <div className="about-layout__content">
            <header className="section-header">
              <h2 id="about-heading">The story so far...</h2>
            </header>
            <div className="about-prose">
              <p>
                Hey there, I'm Brandon. Thanks for stopping by! I'm a product designer with 12 years of
                experience and a background in advertising and visual design. Today, I lead product
                design end-to-end at Flipp, helping cross-functional teams turn complex user problems
                into thoughtful, shipped experiences.
              </p>
              <p>
                Along the way, I've designed mobile and SaaS products, built design systems, mentored
                designers, and scaled design operations across multiple products and teams. My approach
                combines deep UX research, strong visual craft, and modern AI-driven workflows to rapidly
                prototype, explore complex interactions, and bridge the gap between design and front-end
                code.
              </p>
              <p>
                Whether I'm running usability studies, refining component libraries, or partnering with
                engineering on implementation. I care about building engaging, intuitive products
                grounded in research and crafted with intention. If anything here resonates, I'd love to
                talk.
              </p>
              <div className="about-experience">
                <h3 className="about-tools__heading">Experience</h3>
                <ul className="experience-cards" id="experience-cards" aria-label="Work experience">
                  {experience.map((item) => (
                    <ExperienceCard key={item.company} item={item} />
                  ))}
                </ul>
              </div>
              <div className="about-tools">
                <h3 className="about-tools__heading">Skills</h3>
                <ul className="about-tools__list" aria-label="Brandon's skills">
                  {SKILLS.map((skill) => (
                    <li key={skill.label} className="about-tools__chip">
                      <span className="material-symbols-outlined about-tools__chip-icon" aria-hidden="true">
                        {skill.icon}
                      </span>
                      <span>{skill.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="about-tools">
                <h3 className="about-tools__heading">Tools</h3>
                <ul className="about-tools__list" aria-label="Tools Brandon uses">
                  {TOOLS.map((tool) => (
                    <li key={tool.label} className="about-tools__chip">
                      <img
                        className={`about-tools__chip-logo${
                          tool.modifier ? ` about-tools__chip-logo--${tool.modifier}` : ""
                        }`}
                        src={tool.logo}
                        alt=""
                        width="16"
                        height="16"
                        loading="lazy"
                        decoding="async"
                      />
                      <span>{tool.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
