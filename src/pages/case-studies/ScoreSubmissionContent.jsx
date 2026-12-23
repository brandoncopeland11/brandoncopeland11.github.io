import { DecisionCarousel } from "../../components/case-study/DecisionCarousel.jsx";
import { NextProject } from "../../components/case-study/NextProject.jsx";
import { ZoomableImage } from "../../components/case-study/ZoomableImage.jsx";
import { projects } from "../../data/projects.js";
import { HeroPrototypeButton } from "../../components/prototypes/HeroPrototypeButton.jsx";

const project = projects.find((item) => item.href === "/work/live-scoring/");
const heroImage = "/case-studies/project-three/thumbnail-default.webp";

function ImagePlaceholder({ caption, className = "case-study-visual case-study-visual--wide" }) {
  return (
    <figure className={className}>
      <div className="case-study-visual__placeholder" aria-hidden="true" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

function ConceptGallery({ label, items }) {
  return (
    <div className="score-concept__gallery" aria-label={label}>
      {items.map((item) =>
        item.src ? (
          <figure className="case-study-visual" key={item.src}>
            <ZoomableImage
              className="case-study-image"
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              loading="lazy"
              decoding="async"
            />
            {item.caption ? <figcaption>{item.caption}</figcaption> : null}
          </figure>
        ) : (
          <ImagePlaceholder
            key={item.caption}
            className="case-study-visual"
            caption={item.caption}
          />
        )
      )}
    </div>
  );
}

function ResearchTripMap() {
  return (
    <figure className="score-trip-map">
      <div className="score-trip-map__canvas">
        <img
          className="score-trip-map__image"
          src="/case-studies/project-three/us-map.svg"
          alt=""
          width="959"
          height="593"
        />
        <span className="score-trip-map__pin score-trip-map__pin--la">
          <span className="score-trip-map__dot" aria-hidden="true" />
          Los Angeles
        </span>
        <span className="score-trip-map__pin score-trip-map__pin--ny">
          <span className="score-trip-map__dot" aria-hidden="true" />
          New York
        </span>
      </div>
      <figcaption>Onsite interview trips to Los Angeles and New York.</figcaption>
    </figure>
  );
}

export function ScoreSubmissionContent() {
  return (
    <article className="case-study">
      <header className="case-study-header case-study-header--image case-study-header--project-three">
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
          <HeroPrototypeButton />
        </div>
      </header>
      <div className="case-study-content container">
        <DecisionCarousel>
          <div>
            <dt>Problem</dt>
            <dd>
              Student staff struggled to track scores and trust their submissions because of
              outdated software or pen-and-paper.
            </dd>
          </div>
          <div>
            <dt>Decision</dt>
            <dd>
              Design a tablet flow that makes in-game score submission faster and builds staff
              confidence.
            </dd>
          </div>
          <div>
            <dt>Result</dt>
            <dd>
              10/10 participants preferred the plus and minus concept, and a campus director
              said new staff could be trained in 10 minutes.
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
              Student Staff is Fusion Play's tablet app for intramural game-site staff. During
              live games they check in players, track the score, and handle other match actions
              from one place.
            </p>
            <p>
              Scorekeeping was still one of the hardest parts of that job. Staff needed a faster
              way to submit scores during play, stay confident in what they entered, and keep
              the rest of the game page in view.
            </p>
            <p>
              The shipped direction used plus and minus controls for live scoring, kept the full
              game page available, and added a keypad for quick edits after a game ended.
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
              <dd>August 2019 to August 2022</dd>
            </div>
          </dl>
        </section>
        <figure className="case-study-visual case-study-visual--wide">
          <ZoomableImage
            className="case-study-image"
            src={heroImage}
            alt="Fusion efficient score submission: tablet scoring interface"
            loading="lazy"
            decoding="async"
          />
          <figcaption>Tablet scoring interface for managing a live game.</figcaption>
        </figure>
        <section className="case-study-company-intro" aria-labelledby="context-heading">
          <div className="case-study-company-intro__logo-wrap">
            <img
              className="case-study-company-intro__logo"
              src="/assets/logos/innosoft.png"
              alt=""
              width="48"
              height="48"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="case-study-company-intro__copy">
            <h2 id="context-heading" data-subnav="false">
              What is Fusion Play?
            </h2>
            <p>
              Fusion Play is intramural league software from InnoSoft Canada. Student Staff is
              the tablet experience game-site staff use during play to update scores, track
              check-ins, and manage game status.
            </p>
          </div>
        </section>
        <section className="case-study-section" aria-labelledby="problem-heading">
          <div className="case-study-copy">
            <h2 id="problem-heading">Problem</h2>
            <p>
              During live games, student staff had to track the score under time pressure.
              Outdated software and pen-and-paper made it hard to stay accurate, and many staff
              did not trust the scores they submitted.
            </p>
          </div>
          <article className="score-persona" aria-labelledby="persona-heading">
            <h3 id="persona-heading" className="score-persona__title">
              Persona
            </h3>
            <header className="score-persona__header">
              <div className="score-persona__avatar" aria-hidden="true">
                CN
              </div>
              <div>
                <p className="score-persona__role">Full-time student, staff</p>
                <p className="score-persona__name">Chris Nolan</p>
                <p className="score-persona__meta">22, Male</p>
              </div>
            </header>
            <blockquote className="score-persona__quote">
              <p>
                I need a simple way to keep score during a live game without second-guessing
                every entry.
              </p>
            </blockquote>
            <ul className="score-persona__traits" aria-label="Persona traits">
              <li>Active</li>
              <li>Hardworking</li>
              <li>Organized</li>
              <li>Connected</li>
              <li>Social</li>
            </ul>
            <div className="score-persona__grid">
              <div>
                <h4>Goals</h4>
                <ul>
                  <li>Make sure gameplay goes smoothly</li>
                  <li>Complete tasks assigned by an admin</li>
                  <li>Manage players and teams</li>
                </ul>
              </div>
              <div>
                <h4>Wants and needs</h4>
                <ul>
                  <li>An easy way to check in players</li>
                  <li>More confidence completing in-game actions</li>
                </ul>
              </div>
              <div>
                <h4>Frustrations</h4>
                <ul>
                  <li>Game forfeits</li>
                  <li>Dealing with outdated software</li>
                  <li>Submitting scores under pressure</li>
                </ul>
              </div>
            </div>
          </article>
        </section>
        <section
          className="case-study-section case-study-section--split case-study-section--split-list"
          aria-labelledby="goal-heading"
        >
          <div className="case-study-copy">
            <h2 id="goal-heading" data-subnav-label="Goal">
              Goal and direction
            </h2>
          </div>
          <ul className="case-study-list">
            <li>
              <strong>Understand staff pain points:</strong> learn where student staff struggle
              to keep score, stay accurate, and feel confident during live games.
            </li>
            <li>
              <strong>Make scoring faster:</strong> design a clearer submission flow that
              reduces extra steps and helps staff trust the score they enter.
            </li>
            <li>
              <strong>Follow the game-day workflow:</strong> map how staff check in players,
              manage the match, and handle the other actions around scoring.
            </li>
          </ul>
        </section>
        <section
          className="case-study-section case-study-section--process"
          aria-labelledby="process-heading"
        >
          <div className="case-study-copy">
            <h2 id="process-heading">Process</h2>
            <p>
              The work started onsite in Los Angeles and New York, where we watched staff keep
              score during live games. Those visits showed the same pattern in both cities:
              scorekeeping felt harder than it should, and staff lacked confidence that the
              submitted score was right.
            </p>
            <p>
              We used those observations to shape 4 rounds of research, starting with
              interviews and moving into usability tests and an A/B test on score submission.
              Across the sessions we looked at score submission, sportsmanship, completing a
              game, default or forfeit, adding a player, and canceling a game.
            </p>
            <p>
              In later tests, participants stepped into the role of a student game-site staff
              member running a morning volleyball match. Players were already checked in, the
              match was about to start, and a tablet was ready for live scoring.
            </p>
          </div>
          <ResearchTripMap />
        </section>
        <section
          className="case-study-section case-study-section--research-rounds"
          aria-labelledby="research-heading"
        >
          <div className="case-study-copy">
            <h2 id="research-heading" data-subnav-label="Research">
              Research rounds
            </h2>
          </div>
        </section>
        <section className="case-study-testing-grid" aria-labelledby="research-heading">
          <article className="case-study-test-block case-study-test-block--tone-1">
            <header className="case-study-test-block__header">
              <span className="case-study-test-block__index" aria-hidden="true">01</span>
              <div>
                <p className="case-study-test-block__eyebrow">1:1 interview</p>
                <h3 className="case-study-test-block__title">Initial observations</h3>
              </div>
            </header>
            <div className="case-study-test-block__body">
              <dl className="case-study-test-block__meta">
                <div>
                  <dt># of participants</dt>
                  <dd>5</dd>
                </div>
                <div>
                  <dt>Method</dt>
                  <dd>1:1 interview</dd>
                </div>
              </dl>
              <div className="case-study-test-block__objectives">
                <p className="case-study-test-block__label">Objectives</p>
                <ul className="case-study-test-block__list">
                  <li>Dig deeper into our initial onsite observations.</li>
                  <li>Learn how staff currently track scores and manage a live game.</li>
                  <li>Understand where confidence breaks down during scorekeeping.</li>
                </ul>
              </div>
            </div>
          </article>
          <article className="case-study-test-block case-study-test-block--tone-2">
            <header className="case-study-test-block__header">
              <span className="case-study-test-block__index" aria-hidden="true">02</span>
              <div>
                <p className="case-study-test-block__eyebrow">Usability test</p>
                <h3 className="case-study-test-block__title">In-game actions</h3>
              </div>
            </header>
            <div className="case-study-test-block__body">
              <dl className="case-study-test-block__meta">
                <div>
                  <dt># of participants</dt>
                  <dd>5</dd>
                </div>
                <div>
                  <dt>Method</dt>
                  <dd>Usability test</dd>
                </div>
              </dl>
              <div className="case-study-test-block__objectives">
                <p className="case-study-test-block__label">Objectives</p>
                <ul className="case-study-test-block__list">
                  <li>Gather feedback around in-game actions.</li>
                  <li>See how staff move between check-in, scoring, and game status.</li>
                  <li>Identify which actions feel slow, unclear, or easy to miss.</li>
                </ul>
              </div>
            </div>
          </article>
          <article className="case-study-test-block case-study-test-block--tone-1">
            <header className="case-study-test-block__header">
              <span className="case-study-test-block__index" aria-hidden="true">03</span>
              <div>
                <p className="case-study-test-block__eyebrow">A/B test</p>
                <h3 className="case-study-test-block__title">Score submission</h3>
              </div>
            </header>
            <div className="case-study-test-block__body">
              <dl className="case-study-test-block__meta">
                <div>
                  <dt># of participants</dt>
                  <dd>10</dd>
                </div>
                <div>
                  <dt>Method</dt>
                  <dd>A/B test</dd>
                </div>
              </dl>
              <div className="case-study-test-block__objectives">
                <p className="case-study-test-block__label">Objectives</p>
                <ul className="case-study-test-block__list">
                  <li>Focus on score submission.</li>
                  <li>Compare how each concept awards points to the correct team.</li>
                  <li>See whether staff can add and correct scores without extra math.</li>
                </ul>
              </div>
            </div>
          </article>
          <article className="case-study-test-block case-study-test-block--tone-2">
            <header className="case-study-test-block__header">
              <span className="case-study-test-block__index" aria-hidden="true">04</span>
              <div>
                <p className="case-study-test-block__eyebrow">Usability test</p>
                <h3 className="case-study-test-block__title">Final refinement</h3>
              </div>
            </header>
            <div className="case-study-test-block__body">
              <dl className="case-study-test-block__meta">
                <div>
                  <dt># of participants</dt>
                  <dd>5</dd>
                </div>
                <div>
                  <dt>Method</dt>
                  <dd>Usability test</dd>
                </div>
              </dl>
              <div className="case-study-test-block__objectives">
                <p className="case-study-test-block__label">Objectives</p>
                <ul className="case-study-test-block__list">
                  <li>Collect final feedback for further refinement.</li>
                  <li>Confirm the preferred scoring controls still work in the full game flow.</li>
                  <li>Catch remaining clarity issues before the design is finalized.</li>
                </ul>
              </div>
            </div>
          </article>
        </section>
        <section
          className="case-study-section case-study-section--explorations"
          aria-labelledby="explorations-heading"
        >
          <div className="case-study-copy">
            <h2 id="explorations-heading" data-subnav="false">
              Test 3: Score submission
            </h2>
            <p>
              This round compared two score submission concepts to learn which one staff could
              use more easily during a live game.
            </p>
          </div>
          <div className="score-concepts" aria-label="Score submission concepts">
            <article className="score-concept">
              <h3>Concept A</h3>
              <p>
                10/10 added a score with no difficulties, 10/10 understood the team they were
                awarding points to, and 9/10 expected to add 1 point using plus or minus.
                Participants also said the keypad is useful after games, and that the editing
                state needed more clarity.
              </p>
              <ConceptGallery
                label="Concept A screens"
                items={[
                  {
                    src: "/case-studies/project-three/concept-a-score-saved.png",
                    alt: "Concept A tablet scoring screen with plus and minus controls for both teams and a keypad icon under Edit Score.",
                    caption: "Concept A: plus and minus controls for both teams.",
                    width: 1024,
                    height: 768,
                  },
                  {
                    src: "/case-studies/project-three/concept-a-edit-score-keyboard.png",
                    alt: "Concept A tablet keypad for editing a team score after the game.",
                    caption: "Concept A: keypad for editing the score.",
                    width: 1024,
                    height: 768,
                  },
                ]}
              />
            </article>
            <article className="score-concept">
              <h3>Concept B</h3>
              <p>
                7/10 found it confusing that plus and minus sat on the opposite side from the
                team logo. All participants used the toggle to switch teams, but mentioned it
                slowed them down.
              </p>
              <ConceptGallery
                label="Concept B screens"
                items={[
                  {
                    src: "/case-studies/project-three/concept-b-score-saved.png",
                    alt: "Concept B tablet scoring screen with the currently editing team on the left and plus and minus controls on the right.",
                    caption: "Concept B: currently editing with plus and minus on the right.",
                    width: 1024,
                    height: 768,
                  },
                  {
                    src: "/case-studies/project-three/concept-b-edit-score-keyboard.png",
                    alt: "Concept B tablet keypad for editing a team score after the game.",
                    caption: "Concept B: keypad for editing the score.",
                    width: 1024,
                    height: 768,
                  },
                ]}
              />
            </article>
          </div>
        </section>
        <section className="case-study-feedback-board" aria-labelledby="feedback-heading">
          <header className="case-study-feedback-board__header">
            <h2 id="feedback-heading">User feedback</h2>
            <div className="case-study-feedback-board__intro">
              <p>
                Staff and admin reactions to live scoring controls, post-game edits, and the
                math required during a game.
              </p>
              <ul className="case-study-feedback-board__legend" aria-label="Sticky note color key">
                <li className="case-study-feedback-board__legend-item case-study-feedback-board__legend-item--comment">
                  <span className="case-study-feedback-board__legend-swatch" aria-hidden="true" />{" "}
                  Comment
                </li>
                <li className="case-study-feedback-board__legend-item case-study-feedback-board__legend-item--positive">
                  <span className="case-study-feedback-board__legend-swatch" aria-hidden="true" />{" "}
                  Positive
                </li>
                <li className="case-study-feedback-board__legend-item case-study-feedback-board__legend-item--negative">
                  <span className="case-study-feedback-board__legend-swatch" aria-hidden="true" />{" "}
                  Negative
                </li>
                <li className="case-study-feedback-board__legend-item case-study-feedback-board__legend-item--highlight">
                  <span className="case-study-feedback-board__legend-swatch" aria-hidden="true" />{" "}
                  Key highlight
                </li>
              </ul>
            </div>
          </header>
          <div className="case-study-feedback-board__whiteboard" role="list">
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--comment case-study-sticky-note--1"
              role="listitem"
            >
              <p>“Keyboard is nice for after a game”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--highlight case-study-sticky-note--2"
              role="listitem"
            >
              <p>It's more intuitive to see the plus/minus at the same time. Increases speed.</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--positive case-study-sticky-note--3"
              role="listitem"
            >
              <p>Currently editing indicator was helpful on the keyboard screen</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--comment case-study-sticky-note--4"
              role="listitem"
            >
              <p>
                Admins want to reduce the amount of tasks staff members need to do during
                games.
              </p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--positive case-study-sticky-note--5"
              role="listitem"
            >
              <p>“The plus/minus will help reduce the margin for error”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--comment case-study-sticky-note--6"
              role="listitem"
            >
              <p>
                “We want to reduce the math that staff have to currently do while keeping
                score”
              </p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--positive case-study-sticky-note--7"
              role="listitem"
            >
              <p>
                “Plus and minus would be easier to use if we are tracking the score while the
                game is in progress”
              </p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--negative case-study-sticky-note--8"
              role="listitem"
            >
              <p>“The flow of backspacing the score then adding a new number is tedious”</p>
            </blockquote>
          </div>
        </section>
        <section className="case-study-section" aria-labelledby="design-heading">
          <div className="case-study-copy">
            <h2 id="design-heading">Design</h2>
            <p>
              We shipped the plus and minus model from Concept A inside the full Student Staff
              game-day flow. Staff stay on the game page while they check in players, track the
              score, handle sportsmanship, and make keypad edits after a game ends.
            </p>
          </div>
        </section>
        <div className="score-design-gallery" aria-label="Design visuals">
          <figure className="case-study-visual">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-three/games-overview.png"
              alt="Fusion games overview with the calendar, daily schedule, and Add game and Filter controls."
              width="1024"
              height="768"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Games Overview: See all games for that day, add a game, and filter by activity.
            </figcaption>
          </figure>
          <figure className="case-study-visual">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-three/game-page.png"
              alt="Fusion game page for checking in players, setting team status, and submitting the score."
              width="1024"
              height="768"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Game page: manage games, check in players, and submit the score.</figcaption>
          </figure>
          <figure className="case-study-visual">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-three/concept-a-score-saved.png"
              alt="Concept A tablet scoring screen with plus and minus controls for both teams."
              width="1024"
              height="768"
              loading="lazy"
              decoding="async"
            />
            <figcaption>Score submission: stay on top of points scored for each team.</figcaption>
          </figure>
        </div>
        <section
          className="case-study-section case-study-section--outcome"
          aria-labelledby="outcome-heading"
        >
          <div className="case-study-copy">
            <h2 id="outcome-heading">Outcome</h2>
            <figure className="score-quote">
              <div className="score-quote__logo">
                <img
                  className="score-quote__logo-mark score-quote__logo-mark--light"
                  src="/case-studies/project-three/mines-logo.png"
                  alt="Colorado School of Mines"
                  width="1459"
                  height="1459"
                />
                <img
                  className="score-quote__logo-mark score-quote__logo-mark--dark"
                  src="/case-studies/project-three/mines-logo-white.png"
                  alt=""
                  width="1459"
                  height="1459"
                />
              </div>
              <div className="score-quote__body">
                <blockquote>
                  <p>
                    “If I hire a new student staff member, I think with this I could have them
                    trained and ready to go in 10 minutes.”
                  </p>
                </blockquote>
                <figcaption>
                  <strong>Colorado School of Mines</strong>
                  <span>Director of IM and Club Sports</span>
                </figcaption>
              </div>
            </figure>
            <ul className="case-study-outcome-grid">
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">✅</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">Faster staff ramp-up</h3>
                  <p>
                    Campus directors said a new student staff member could be trained and ready
                    to run games in about 10 minutes.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">➕</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">Plus and minus shipped</h3>
                  <p>
                    The preferred live-scoring pattern put both controls in view at once, which
                    staff called faster and admins expected to lower scoring errors.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">⌨️</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">Keypad for post-game edits</h3>
                  <p>
                    After a game ends, staff can still correct a score quickly, with a clearer
                    editing state on the keypad screen.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">🎯</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">Less math during play</h3>
                  <p>
                    Admins wanted fewer mid-game tasks and less mental math while keeping score.
                    Plus and minus supported that without pulling staff off the game page.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>
        <section
          className="case-study-section case-study-section--split case-study-section--split-list"
          aria-labelledby="reflections-heading"
        >
          <div className="case-study-copy">
            <h2 id="reflections-heading">Reflections</h2>
          </div>
          <ul className="case-study-list">
            <li>
              <strong>Use the design system after you know the audience:</strong> an established
              system can speed concept exploration, but only after the staff workflow is clear.
              Skipping that understanding just produces polished guesses.
            </li>
            <li>
              <strong>Split tests by focus, then recombine:</strong> separate rounds helped us
              dig into scoring, then a later full-flow test confirmed check-in, scoring, and
              game status still worked together during a live game.
            </li>
            <li>
              <strong>Live observation mattered:</strong> score submission is hard to judge in a
              remote prototype. Onsite games showed pressure, interruptions, and confidence
              issues that Zoom sessions could not.
            </li>
            <li>
              <strong>Scoring changes by activity:</strong> the same screen has to support
              sports that award points differently, from one-point updates to larger score
              jumps.
            </li>
          </ul>
        </section>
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
