import { CaseStudySlide } from "../../components/case-study/CaseStudySlide.jsx";
import { DecisionCarousel } from "../../components/case-study/DecisionCarousel.jsx";
import { NextProject } from "../../components/case-study/NextProject.jsx";
import { projects } from "../../data/projects.js";

const project = projects.find((item) => item.href === "/case-studies/exploring-leagues/");
const slides = [
  {
    id: "slide-home",
    src: "/case-studies/project-six/slide-01.png",
    alt: "Fusion Play home screen for finding leagues, with browse activities and registration closing soon.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-problem",
    src: "/case-studies/project-six/slide-02.png",
    alt: "Exploring leagues overview: roles, timeline, team, the problem, Sandra Adams persona, and goals.",
    width: 1600,
    height: 1218,
  },
  {
    id: "slide-process",
    navLabel: "Process",
    src: "/case-studies/project-six/slide-03.png",
    alt: "Research process with three rounds of interviews and usability testing, plus student and staff takeaways.",
    width: 1600,
    height: 1817,
  },
  {
    id: "slide-ideation",
    navLabel: "Ideation",
    src: "/case-studies/project-six/slide-04.png",
    alt: "Early iterations of league discovery, search, filters, and homepage concepts.",
    width: 1600,
    height: 2570,
  },
  {
    id: "slide-design",
    navLabel: "Design",
    src: "/case-studies/project-six/slide-05.png",
    alt: "Final UX for finding new leagues, refining search filters, and browsing upcoming games.",
    width: 1600,
    height: 3700,
  },
  {
    id: "slide-outcome",
    navLabel: "Outcome",
    src: "/case-studies/project-six/slide-06.png",
    alt: "Outcome: Fusion Play is used by 50+ universities and colleges, with 30k+ player app downloads.",
    width: 1600,
    height: 1553,
  },
];

export function ExploringLeaguesContent() {
  return (
    <article className="case-study">
      <header className="case-study-header case-study-header--image case-study-header--project-six">
        <div className="container">
          <h1>{project.title}</h1>
          <div className="case-study-company">
            <span>Completed while at</span>{" "}
            <img
              className="case-study-company__logo"
              src="/assets/logos/innosoft.png"
              alt=""
              width="24"
              height="24"
              loading="lazy"
              decoding="async"
            />{" "}
            <strong>Fusion</strong>
          </div>
        </div>
      </header>
      <div className="case-study-content container">
        <DecisionCarousel>
          <div>
            <dt>Problem</dt>
            <dd>
              Outdated, non-mobile-friendly platforms made it hard for students to choose and
              join leagues, divisions, and teams.
            </dd>
          </div>
          <div>
            <dt>Decision</dt>
            <dd>
              As part of Fusion Play, the goal was to provide students with an easy way to
              explore intramural teams and activities at their school.
            </dd>
          </div>
          <div>
            <dt>Result</dt>
            <dd>
              Fusion Play is used by 50+ universities and colleges, with 30k+ player app
              downloads.
            </dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>UX Design Lead for UX/UI, research and user testing, and product strategy.</dd>
          </div>
        </DecisionCarousel>
        <section className="case-study-overview" aria-labelledby="overview-heading">
          <div className="case-study-copy">
            <h2 id="overview-heading">Overview</h2>
            <p>
              Fusion Play is an app dedicated to University and College students interested in
              joining Intramural sports, enabling them to easily find and join their preferred
              teams and activities.
            </p>
            <p>
              Universities and colleges provide a variety of intramural activities for their
              students, but the process of choosing and joining leagues is often frustrating due
              to outdated, non-mobile-friendly platforms. This hampers student registration for
              leagues, divisions, and teams.
            </p>
            <p>
              The app focused the homepage on finding new leagues, with filters for gender, day,
              and time, plus registration cues that help students see when signup is opening or
              closing.
            </p>
          </div>
          <dl className="case-study-meta">
            <div>
              <dt>My contribution</dt>
              <dd>UX/UI Design</dd>
              <dd>Research & User Testing</dd>
              <dd>Product Strategy</dd>
            </div>
            <div>
              <dt>The team</dt>
              <dd>UX Designer (yours truly)</dd>
              <dd>Product Manager</dd>
              <dd>Tech Lead</dd>
              <dd>Flutter Developer ×2</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>2021</dd>
            </div>
          </dl>
        </section>
        <div className="case-study-dribbble-stack">
          {slides.map((slide, index) => (
            <CaseStudySlide key={slide.src} {...slide} eager={index === 0} />
          ))}
        </div>
        <div className="case-study-copy case-study-dribbble-links">
          <p>
            <a
              href="https://xd.adobe.com/view/e6b3bd03-3d71-416d-9b39-6b49d3a46858-b3e0/screen/9694608a-1485-421c-abbe-eb9ccf5a3b11?fullscreen"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>View prototype</strong>
            </a>
          </p>
          <p>Visit Fusion to learn more about Fusion Play!</p>
          <p>
            <a href="https://www.fusionfamily.com/fusionplay" target="_blank" rel="noopener noreferrer">
              www.fusionfamily.com/fusionplay
            </a>
          </p>
          <p>View the Fusion Player App on the App Store</p>
          <p>
            <a
              href="https://apps.apple.com/ca/app/fusion-play/id1590163866"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://apps.apple.com/ca/app/fusion-play/id1590163866
            </a>
          </p>
        </div>
        <section className="case-study-disclaimer">
          <h2>Disclaimer</h2>
          <p>
            This project was completed as an employee of InnoSoft Canada. I do not claim
            ownership or credit for other employees' work, or for other services shown in this
            case study.
          </p>
          <p>
            This page is for portfolio viewing only. All information is shared in good faith.
            Please{" "}
            <a href="/#contact">contact me</a>{" "}
            if anything here needs clarification.
          </p>
        </section>
        <NextProject />
      </div>
    </article>
  );
}
