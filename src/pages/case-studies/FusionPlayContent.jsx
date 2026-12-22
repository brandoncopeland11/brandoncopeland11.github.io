import { CaseStudySlide } from "../../components/case-study/CaseStudySlide.jsx";
import { DecisionCarousel } from "../../components/case-study/DecisionCarousel.jsx";
import { NextProject } from "../../components/case-study/NextProject.jsx";
import { projects } from "../../data/projects.js";

const project = projects.find((item) => item.href === "/case-studies/fusion-play/");
const slides = [
  {
    id: "slide-cover",
    src: "/case-studies/project-five/slide-01.png",
    alt: "Fusion Play product overview cover with the player app, staff app, and admin CMS.",
    width: 3200,
    height: 2400,
  },
  {
    id: "slide-products",
    src: "/case-studies/project-five/slide-02.png",
    alt: "Fusion Play overview: roles, timeline, team, and the three products for players, staff, and admins.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-onboarding",
    src: "/case-studies/project-five/slide-03.png",
    alt: "Player app onboarding screens: Welcome to Fusion Play, Play together, and Know your schedule.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-opportunity",
    navLabel: "Opportunity",
    src: "/case-studies/project-five/slide-04.png",
    alt: "The opportunity: intramural competition, known focus areas, and the need for in-person user research.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-research",
    navLabel: "Research",
    src: "/case-studies/project-five/slide-05.png",
    alt: "Why LA and NY: enrolment research, 35 interviews, and quotes from students, staff, and admins.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-interviews",
    src: "/case-studies/project-five/slide-06.png",
    alt: "Onsite research photos with intramural staff, players, referees, and game site staff.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-direction",
    src: "/case-studies/project-five/slide-07.png",
    alt: "Clear direction from onsite research, key pain points, and product strategy for player, staff, and admin.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-process",
    navLabel: "Process",
    src: "/case-studies/project-five/slide-08.png",
    alt: "Process: early adopter program with admins, then Define, Collect, Ideate, Test, Refine, and Implement.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-cms-concepts",
    navLabel: "Admin CMS",
    src: "/case-studies/project-five/slide-09.png",
    alt: "Early lo-fi CMS concepts for league creation, scheduling, and team management.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-admin-feedback",
    src: "/case-studies/project-five/slide-10.png",
    alt: "A collection of admin feedback from the 8 week early adopter program.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-player-concepts",
    navLabel: "Player App",
    src: "/case-studies/project-five/slide-11.png",
    alt: "Early lo-fi player app concepts for finding leagues, teams, and managing a schedule.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-player-feedback",
    src: "/case-studies/project-five/slide-12.png",
    alt: "A collection of player feedback from A/B tests and task assessments.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-staff-concepts",
    navLabel: "Staff App",
    src: "/case-studies/project-five/slide-13.png",
    alt: "Early lo-fi staff app concepts for player check-in, schedules, and game filters.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-staff-feedback",
    src: "/case-studies/project-five/slide-14.png",
    alt: "A collection of staff feedback from 4 rounds of user testing.",
    width: 1600,
    height: 1200,
  },
  {
    id: "slide-player-app",
    navLabel: "Design",
    src: "/case-studies/project-five/slide-15.png",
    alt: "Player app UX: find new leagues, know your schedule, team central, game insights, and recruiting.",
    width: 1600,
    height: 7296,
  },
  {
    id: "slide-staff-app",
    src: "/case-studies/project-five/slide-16.png",
    alt: "Staff app UX: games today, manage games, add games on site, filters, and player ejections.",
    width: 1600,
    height: 3682,
  },
  {
    id: "slide-admin-cms",
    src: "/case-studies/project-five/slide-17.png",
    alt: "Admin CMS UX: dashboard, game details, check-in status, and creating a new league.",
    width: 1600,
    height: 3510,
  },
];

export function FusionPlayContent() {
  return (
    <article className="case-study">
      <header className="case-study-header case-study-header--image case-study-header--project-five">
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
              The intramural space had competition, but existing products missed user needs:
              desktop-only software, weak schedule communication, game forfeits, and
              registration friction.
            </dd>
          </div>
          <div>
            <dt>Decision</dt>
            <dd>
              Build three products: a mobile player app, a tablet staff app, and a web admin
              CMS.
            </dd>
          </div>
          <div>
            <dt>Result</dt>
            <dd>
              Fusion Play launched to 50+ universities and colleges, with 30k+ player app
              downloads.
            </dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>UX Design Lead for UX design, research and user testing, and product strategy.</dd>
          </div>
        </DecisionCarousel>
        <section className="case-study-overview" aria-labelledby="overview-heading">
          <div className="case-study-copy">
            <h2 id="overview-heading">Overview</h2>
            <p>
              In August 2019, I was tasked with the opportunity to create a new product focused
              on providing Universities and Colleges with a platform to manage their Intramural
              activities.
            </p>
            <p>
              Fast forward to today, Fusion Play has reimagined what is the expected experience
              for students to find, manage, and participate in Intramural sports at their
              school.
            </p>
            <p>
              Fusion Play consists of 3 products that were created to help solve user problems
              targeted towards 4 key personas.
            </p>
          </div>
          <dl className="case-study-meta">
            <div>
              <dt>My contribution</dt>
              <dd>UX Design</dd>
              <dd>Research & User Testing</dd>
              <dd>Product Strategy</dd>
            </div>
            <div>
              <dt>The team</dt>
              <dd>UX Designer (yours truly)</dd>
              <dd>Product Manager</dd>
              <dd>Tech Lead</dd>
              <dd>Flutter Developer</dd>
              <dd>Angular Developer</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>August 2019 to August 2022</dd>
            </div>
          </dl>
        </section>
        <div className="case-study-dribbble-stack">
          {slides.map((slide, index) => (
            <CaseStudySlide key={slide.src} {...slide} eager={index === 0} />
          ))}
        </div>
        <div className="case-study-copy case-study-dribbble-links">
          <p>Check out each prototype below...</p>
          <ul className="case-study-list">
            <li>
              <a
                href="https://xd.adobe.com/view/e6b3bd03-3d71-416d-9b39-6b49d3a46858-b3e0/screen/4fdc619c-864a-4c13-a7d1-eb4a40d0af9d"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>View Admin CMS Prototype</strong>
              </a>
            </li>
            <li>
              <a
                href="https://xd.adobe.com/view/e6b3bd03-3d71-416d-9b39-6b49d3a46858-b3e0/screen/1b2ea36a-6642-4dae-9b9f-f2f2250629f4"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>View Staff App Prototype</strong>
              </a>
            </li>
            <li>
              <a
                href="https://xd.adobe.com/view/e6b3bd03-3d71-416d-9b39-6b49d3a46858-b3e0/screen/64a99a22-f2a1-48ec-a3f9-9ba8a57fc394?fullscreen"
                target="_blank"
                rel="noopener noreferrer"
              >
                <strong>View Player App Prototype</strong>
              </a>
            </li>
          </ul>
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
