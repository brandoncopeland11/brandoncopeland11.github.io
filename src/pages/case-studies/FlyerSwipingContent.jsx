import { DecisionCarousel } from "../../components/case-study/DecisionCarousel.jsx";
import { ExplorationsCarousel } from "../../components/case-study/ExplorationsCarousel.jsx";
import { LazyVideo } from "../../components/case-study/LazyVideo.jsx";
import { NextProject } from "../../components/case-study/NextProject.jsx";
import { ZoomableImage } from "../../components/case-study/ZoomableImage.jsx";

export function FlyerSwipingContent() {
  return (
    <article className="case-study">
      <header className="case-study-header case-study-header--image case-study-header--project-four">
        <div className="container">
          <nav className="case-study-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>{" "}
            <span aria-hidden="true">→</span>{" "}
            <a href="/#work">Work</a>{" "}
            <span aria-hidden="true">→</span>{" "}
            <span>Increased cross-browse adoption by 9%</span>
          </nav>
          <h1>Increased cross-browse adoption by 9%</h1>
          <div className="case-study-company">
            <span>Completed while at</span>{" "}
            <img
              className="case-study-company__logo"
              src="/assets/logos/flipp.png"
              alt=""
              width="24"
              height="24"
              loading="lazy"
              decoding="async"
            />{" "}
            <strong>Flipp</strong>
          </div>
        </div>
      </header>
      <div className="case-study-content container">
        <DecisionCarousel>
          <div>
            <dt>Problem</dt>
            <dd>
              Lack of improvement of flyer swiping and navigation. Little UX signals to support
              continued navigation and flyer browsing.
            </dd>
          </div>
          <div>
            <dt>Decision</dt>
            <dd>Focus on simple swipe awareness functionality while using common UI components.</dd>
          </div>
          <div>
            <dt>Result</dt>
            <dd>Adoption increased by ~9% while browse ad click increased ~44% per user.</dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>Lead product designer and research strategy.</dd>
          </div>
        </DecisionCarousel>
        <section className="case-study-overview" aria-labelledby="overview-heading">
          <div className="case-study-copy">
            <h2 id="overview-heading">Overview</h2>
            <p>
              This project aims to improve the in-flyer "Next Flyer" experience, enhancing
              navigation and driving up to $1MM in revenue through optimized cross-browse
              recommendations.
            </p>
            <p>
              The focus was on helping shoppers better understand that more flyers were
              available to swipe through, while making the recommendation experience clearer and
              more predictable across devices.
            </p>
            <p>
              The final solution introduced swipe education, a next flyer peek, and a pagination
              controller to make cross-browse navigation easier to discover and more consistent.
            </p>
          </div>
          <dl className="case-study-meta">
            <div>
              <dt>My contribution</dt>
              <dd>Product design</dd>
              <dd>Product strategy</dd>
            </div>
            <div>
              <dt>The team</dt>
              <dd>Product designer (me)</dd>
              <dd>Product manager</dd>
              <dd>Engineering manager</dd>
              <dd>2 iOS engineers</dd>
              <dd>2 Android engineers</dd>
              <dd>2 backend engineers</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>September to December 2024</dd>
            </div>
          </dl>
        </section>
        <figure className="case-study-visual case-study-visual--wide">
          <LazyVideo
            className="case-study-video"
            src="/case-studies/project-four/Image%202.mp4"
            aria-label="Flyer swiping hero-supporting animation."
          />
          <figcaption>Flyer swiping user education animation.</figcaption>
        </figure>
        <section className="case-study-company-intro" aria-labelledby="context-heading">
          <div className="case-study-company-intro__logo-wrap">
            <img
              className="case-study-company-intro__logo"
              src="/assets/logos/flipp.png"
              alt=""
              width="48"
              height="48"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="case-study-company-intro__copy">
            <h2 id="context-heading">What is Flipp?</h2>
            <p>
              Flipp is a shopping platform that lets users discover deals, coupons, and flyers
              from local retailers to save money on products.
            </p>
          </div>
        </section>
        <section className="case-study-section" aria-labelledby="problem-heading">
          <div className="case-study-copy">
            <h2 id="problem-heading">Problem</h2>
            <p>
              Flipp's flyer recommendation experience, where shoppers spend 71% of their session
              time and generate 13-14% of ad clicks, had not been updated in 5 years.
            </p>
            <p>
              Before this work, transitions between flyers felt inconsistent and gave users
              little signal that more flyers were available, leading to failed navigation and
              missed engagement opportunities that limited usability and ad performance.
            </p>
          </div>
        </section>
        <section className="case-study-section" aria-labelledby="goals-heading">
          <div className="case-study-copy">
            <h2 id="goals-heading">Goals</h2>
          </div>
          <div className="case-study-goal-cards" aria-label="Goal cards">
            <article className="case-study-goal-card case-study-goal-card--awareness">
              <header className="case-study-goal-card__header">
                <span className="case-study-goal-card__index" aria-hidden="true">1</span>
                <div>
                  <p className="case-study-goal-card__eyebrow">Goal</p>
                  <h3 className="case-study-goal-card__title">Improve awareness</h3>
                </div>
              </header>
              <p className="case-study-goal-card__copy">
                Enhance the in-flyer "Next Flyer" swiping experience by improving user awareness
                and understanding of the swiping functionality.
              </p>
            </article>
            <article className="case-study-goal-card case-study-goal-card--parity">
              <header className="case-study-goal-card__header">
                <span className="case-study-goal-card__index" aria-hidden="true">2</span>
                <div>
                  <p className="case-study-goal-card__eyebrow">Goal</p>
                  <h3 className="case-study-goal-card__title">Reach parity</h3>
                </div>
              </header>
              <p className="case-study-goal-card__copy">
                Enable parity across devices (iOS and Android).
              </p>
            </article>
            <article className="case-study-goal-card case-study-goal-card--relevance">
              <header className="case-study-goal-card__header">
                <span className="case-study-goal-card__index" aria-hidden="true">3</span>
                <div>
                  <p className="case-study-goal-card__eyebrow">Goal</p>
                  <h3 className="case-study-goal-card__title">Increase relevance</h3>
                </div>
              </header>
              <p className="case-study-goal-card__copy">
                Improve flyer predictability and relevancy per user.
              </p>
            </article>
          </div>
        </section>
        <section
          className="case-study-section case-study-section--process"
          aria-labelledby="process-heading"
        >
          <div className="case-study-copy">
            <h2 id="process-heading">Process</h2>
            <p>
              The work moved through define, ideate, refine, test, and ship. Initially, we
              considered a full revamp of the swipe and flyer viewing experience. Exploring
              various options showed that a redesign was not essential, so I leveraged native
              components and common practices to solve the problem.
            </p>
            <p>
              To evaluate the impact of the new designs, we ran a 3-month experiment with a
              small test group in the app. This gave us confidence in making changes to a risky
              area. I was confident skipping usability testing before the experiment because the
              solution relied on common design practices and shared components, which positively
              impacted development time and user interaction.
            </p>
          </div>
        </section>
        <figure className="case-study-visual case-study-visual--inline">
          <ZoomableImage
            className="case-study-image"
            src="/case-studies/project-four/Process.png"
            alt="Flyer swiping process overview."
            loading="lazy"
            decoding="async"
          />
          <figcaption>Flyer swiping process overview.</figcaption>
        </figure>
        <section
          className="case-study-section case-study-section--design"
          aria-labelledby="design-heading"
        >
          <h2 id="design-heading" className="case-study-section--design__heading">Design</h2>
          <div className="case-study-design__intro">
            <p>
              To increase user swiping awareness, we introduced a next flyer "peek" to indicate
              that more flyers were available to swipe to. This was paired with a swipe
              indication pill to further communicate the next flyer functionality.
            </p>
            <p>
              A common component, the pagination controller, was also implemented to improve
              visibility of other flyers in the cross-browse carousel. Although the iOS and
              Android components were slightly different due to platform constraints, the
              functionality stayed the same and did not impact user interaction or education.
            </p>
          </div>
          <div className="case-study-design__detail">
            <div className="case-study-design__cards" aria-label="Design detail cards">
              <article className="case-study-design-card">
                <h3>Structure</h3>
                <p>
                  The swipe indication pill and next flyer peek made the presence of adjacent
                  flyers more visible at the moment users needed the cue.
                </p>
              </article>
              <article className="case-study-design-card">
                <h3>Interaction</h3>
                <p>
                  The flyer peek education showed on every even-numbered session (2, 4, 6),
                  began 1 second after a user landed on a flyer, ran for 1200ms, did not repeat
                  within the same session, and stopped after the sixth session.
                </p>
              </article>
              <article className="case-study-design-card">
                <h3>Polish</h3>
                <p>
                  The swipe indication pill appeared on every session without stopping,
                  reinforcing the interaction pattern over time while keeping behavior
                  consistent across platforms.
                </p>
              </article>
            </div>
          </div>
          <div className="case-study-design__visuals" aria-label="Design visuals">
            <figure className="case-study-visual case-study-visual--wide">
              <ZoomableImage
                className="case-study-image"
                src="/case-studies/project-four/Design%201.png"
                alt="Flyer swiping design visual one."
                loading="lazy"
                decoding="async"
              />
              <figcaption>Flyer swiping animation design and logic</figcaption>
            </figure>
            <figure className="case-study-visual case-study-visual--wide">
              <ZoomableImage
                className="case-study-image"
                src="/case-studies/project-four/Design%202.png"
                alt="Flyer swiping design visual two."
                loading="lazy"
                decoding="async"
              />
              <figcaption>Flyer pagination UI component and logic</figcaption>
            </figure>
            <figure className="case-study-visual case-study-visual--wide">
              <LazyVideo
                className="case-study-video"
                src="/case-studies/project-four/Design%203.mp4"
                aria-label="Flyer swiping design animation."
              />
              <figcaption>Flyer swiping design animation.</figcaption>
            </figure>
          </div>
        </section>
        <section
          className="case-study-section case-study-section--outcome"
          aria-labelledby="outcome-heading"
        >
          <div className="case-study-copy">
            <h2 id="outcome-heading">Outcome</h2>
            <p>
              After a 3-month experiment with a small test cohort, the team validated that
              targeted UX changes were enough to improve cross-browse adoption without a full
              redesign before rolling the experience out to all users.
            </p>
            <ul className="case-study-outcome-grid">
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">📈</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">Adoption grew</h3>
                  <p>
                    The test showed that the new UX changes led to a significant increase in
                    cross-browse adoption (+8.92%).
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">🛒</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">Ad engagement improved</h3>
                  <p>
                    Premium cross-browse ad clicks per user increased by 43.83%, and overall
                    premium ad clicks per user increased by 13.14%.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">🚀</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">Rolled out broadly</h3>
                  <p>
                    The experience rolled out to 100% of users, with cross-browse adoption
                    continuing to grow.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>
        <section
          className="case-study-section case-study-section--explorations"
          aria-labelledby="explorations-heading"
        >
          <div className="case-study-copy">
            <h2 id="explorations-heading">Explorations</h2>
            <p>
              Explorations tested different ways to communicate swipe affordance, preview
              adjacent flyers, and balance user education. The final direction focused on cues
              that clarified the gesture without overwhelming the flyer content.
            </p>
          </div>
          <ExplorationsCarousel label="Design exploration visuals">
            <figure className="case-study-visual case-study-explorations-carousel__slide">
              <ZoomableImage
                className="case-study-image"
                src="/case-studies/project-four/Explore%201.png"
                alt="Flyer swiping exploration showing alternative education and swipe cues."
                loading="lazy"
                decoding="async"
              />
              <figcaption>Swipe education and affordance explorations.</figcaption>
            </figure>
            <figure className="case-study-visual case-study-explorations-carousel__slide">
              <ZoomableImage
                className="case-study-image"
                src="/case-studies/project-four/Explore%202.png"
                alt="Flyer swiping exploration showing pagination and cross-browse variations."
                loading="lazy"
                decoding="async"
              />
              <figcaption>Pagination and cross-browse explorations.</figcaption>
            </figure>
          </ExplorationsCarousel>
        </section>
        <section className="case-study-disclaimer">
          <h2>Disclaimer</h2>
          <p>
            This project was completed as an employee of Flipp. I do not claim ownership or
            credit for other employees' work, or for other services shown in this case study.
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
