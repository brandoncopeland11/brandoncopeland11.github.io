import { AddToListPrototype } from "../../components/prototypes/AddToListPrototype.jsx";
import { DecisionCarousel } from "../../components/case-study/DecisionCarousel.jsx";
import { LazyVideo } from "../../components/case-study/LazyVideo.jsx";
import { NextProject } from "../../components/case-study/NextProject.jsx";
import { ZoomableImage } from "../../components/case-study/ZoomableImage.jsx";

export function AddToListContent() {
  return (
    <article className="case-study">
      <header className="case-study-header case-study-header--image case-study-header--project-two">
        <div className="container">
          <nav className="case-study-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>{" "}
            <span aria-hidden="true">→</span>{" "}
            <a href="/#work">Work</a>{" "}
            <span aria-hidden="true">→</span>{" "}
            <span>Unified add to list across the app</span>
          </nav>
          <h1>Unified add to list across the app</h1>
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
              57% of monthly users add an item to their list. Only 38% open the list to manage
              and review.
            </dd>
          </div>
          <div>
            <dt>Decision</dt>
            <dd>
              Continue to encourage users to add items while shopping but strengthen the
              relationship of where they go and how to manage them.
            </dd>
          </div>
          <div>
            <dt>Result</dt>
            <dd>
              Research identified clear improvements to understanding and overall satisfaction
              of item management.
            </dd>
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
              This project aimed to make adding deals and products to the shopping list clearer,
              more consistent, and easier to act on, so users could save items while browsing
              and actually return to shop from their list.
            </p>
            <p>
              57% of MAU add items to their list, but only 38% navigate to the shopping list,
              revealing a disconnect. Users struggled with add-to-list awareness, unclear
              feedback after saving, and finding added items in a busy list.
            </p>
            <p>
              The greatest opportunity was converting engaged visits into EV (engaged visit) +
              add to list sessions by encouraging users to add items during shopping sessions
              and making the relationship between saved items and the shopping list more
              intuitive.
            </p>
          </div>
          <dl className="case-study-meta">
            <div>
              <dt>My contribution</dt>
              <dd>Product Design</dd>
              <dd>Usability Testing</dd>
            </div>
            <div>
              <dt>The team</dt>
              <dd>Product Designer (yours truly)</dd>
              <dd>Product Manager</dd>
              <dd>Engineering Manager</dd>
              <dd>Software Engineer (×5)</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>2025</dd>
            </div>
          </dl>
        </section>
        <figure className="case-study-visual">
          <LazyVideo
            className="case-study-video"
            src="/case-studies/project-two/images/Overview1.mp4"
            aria-label="Add to list user flows across the app."
          />
          <figcaption>Add to list user flows across the app.</figcaption>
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
        <figure className="case-study-visual case-study-visual--wide">
          <ZoomableImage
            className="case-study-image"
            src="/case-studies/project-two/images/Image2.png"
            alt="Add to list user flow within Search."
            loading="lazy"
            decoding="async"
          />
          <figcaption>Add to list user flow within Search.</figcaption>
        </figure>
        <section
          className="case-study-section case-study-section--split"
          aria-labelledby="problem-heading"
        >
          <div className="case-study-copy">
            <h2 id="problem-heading">Problem</h2>
            <p>
              Adding items to a list across the app can be challenging. While it seems
              straightforward, users often struggle to complete the action successfully.
            </p>
            <p>
              The add interaction lacked clarity, failed to show where items went after being
              added, and created inconsistencies that hindered effective shopping list
              management.
            </p>
          </div>
          <figure className="case-study-visual case-study-visual--inline">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-two/images/Problem.png"
              alt="Current experience of adding items to your list via plus and checkmark icon."
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Current experience of adding items to your list via plus and checkmark icon.
            </figcaption>
          </figure>
        </section>
        <section
          className="case-study-section case-study-section--split case-study-section--split-list"
          aria-labelledby="goal-heading"
        >
          <div className="case-study-copy">
            <h2 id="goal-heading">Goal</h2>
          </div>
          <ul className="case-study-list">
            <li>
              <strong>Increase add-to-list awareness:</strong>{" "}
              enhance visibility and discoverability of add to list functionality across the
              app.
            </li>
            <li>
              <strong>Increase consistency:</strong>{" "}
              align the add to list experience across search, in-flyer, and browse so users
              encounter the same patterns no matter how they save an item.
            </li>
            <li>
              <strong>Provide clear feedback:</strong>{" "}
              introduce user feedback that clearly indicates where added items are saved.
            </li>
            <li>
              <strong>Strengthen user understanding:</strong>{" "}
              educate users on the connection between add to list and their shopping list
              through intuitive design and prompts.
            </li>
          </ul>
        </section>
        <div className="case-study-image-grid case-study-image-grid--goal" aria-label="Goal visuals">
          <figure className="case-study-visual case-study-visual--inline">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-two/images/Grid1.png"
              alt="Increasing awareness of the item adding to your list."
              loading="lazy"
              decoding="async"
            />
            <figcaption>Increasing awareness of the item adding to your list.</figcaption>
          </figure>
          <figure className="case-study-visual case-study-visual--inline">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-two/images/Grid2.png"
              alt="Exposing more shopping list functionality across the app."
              loading="lazy"
              decoding="async"
            />
            <figcaption>Exposing more shopping list functionality across the app.</figcaption>
          </figure>
          <figure className="case-study-visual case-study-visual--inline">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-two/images/Grid3.png"
              alt="Establishing consistency of adding items to your list throughout multiple pages."
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Establishing consistency of adding items to your list throughout multiple pages.
            </figcaption>
          </figure>
          <figure className="case-study-visual case-study-visual--inline">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-two/images/Grid4.png"
              alt="Adding items to your list from Browse."
              loading="lazy"
              decoding="async"
            />
            <figcaption>Adding items to your list from Browse.</figcaption>
          </figure>
        </div>
        <section
          className="case-study-section case-study-section--process"
          aria-labelledby="process-heading"
        >
          <div className="case-study-copy">
            <h2 id="process-heading">Process</h2>
            <p>
              The process moved through define, research, ideate, test, refine, and ship. To
              assess the significant design changes, I conducted two rounds of unmoderated user
              testing.
            </p>
            <p>
              This approach provided valuable insights and confidence for further refinement and
              development.
            </p>
          </div>
        </section>
        <figure className="case-study-visual case-study-visual--inline">
          <ZoomableImage
            className="case-study-image"
            src="/case-studies/project-two/images/Process.png"
            alt="Design process of defining the problem to testing ideas and shipping as an experiment."
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            Design process of defining the problem to testing ideas and shipping as an
            experiment.
          </figcaption>
        </figure>
        <section className="case-study-testing-grid" aria-label="Unmoderated testing plan">
          <article className="case-study-test-block case-study-test-block--tone-1">
            <header className="case-study-test-block__header">
              <span className="case-study-test-block__index" aria-hidden="true">01</span>
              <div>
                <p className="case-study-test-block__eyebrow">Unmoderated test</p>
                <h3 className="case-study-test-block__title">Initial Discovery</h3>
              </div>
            </header>
            <div className="case-study-test-block__body">
              <dl className="case-study-test-block__meta">
                <div>
                  <dt># of participants</dt>
                  <dd>10</dd>
                </div>
                <div>
                  <dt>Device</dt>
                  <dd>Mobile</dd>
                </div>
                <div className="case-study-test-block__meta-wide">
                  <dt>User type</dt>
                  <dd>Flipp users, Search users, Prospective users, Browsing users</dd>
                </div>
              </dl>
              <div className="case-study-test-block__objectives">
                <p className="case-study-test-block__label">Objective</p>
                <ul className="case-study-test-block__list">
                  <li>
                    Learn if users understand where clipped items are stored from search and
                    in-flyer.
                  </li>
                  <li>
                    Understand how clipping animations shape list comprehension and whether they
                    encourage adding more items or visiting the list.
                  </li>
                  <li>
                    Gather qualitative feedback to iterate on designs and improve clipping
                    education.
                  </li>
                </ul>
              </div>
            </div>
          </article>
          <article className="case-study-test-block case-study-test-block--tone-2">
            <header className="case-study-test-block__header">
              <span className="case-study-test-block__index" aria-hidden="true">02</span>
              <div>
                <p className="case-study-test-block__eyebrow">Unmoderated test</p>
                <h3 className="case-study-test-block__title">Learning from Iterations</h3>
              </div>
            </header>
            <div className="case-study-test-block__body">
              <dl className="case-study-test-block__meta">
                <div>
                  <dt># of participants</dt>
                  <dd>10</dd>
                </div>
                <div>
                  <dt>Device</dt>
                  <dd>Mobile</dd>
                </div>
                <div className="case-study-test-block__meta-wide">
                  <dt>User type</dt>
                  <dd>Flipp users, Search users, Prospective users, Browsing users</dd>
                </div>
              </dl>
              <div className="case-study-test-block__objectives">
                <p className="case-study-test-block__label">Objective</p>
                <ul className="case-study-test-block__list">
                  <li>
                    Understand reactions to updated search item cards, bottom sheet actions, and
                    “Add to list” language across screens.
                  </li>
                  <li>
                    Learn how users expect to use the Quantity Selector and workflows for adding
                    immediately vs optionally in flyer.
                  </li>
                  <li>Gather qualitative feedback to support further design iteration.</li>
                </ul>
              </div>
            </div>
          </article>
        </section>
        <section className="case-study-feedback-board" aria-labelledby="feedback-heading">
          <header className="case-study-feedback-board__header">
            <h2 id="feedback-heading">User feedback</h2>
            <div className="case-study-feedback-board__intro">
              <p>
                Highlights from unmoderated sessions, synthesized from participant responses
                across both rounds of testing.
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
              className="case-study-sticky-note case-study-sticky-note--positive case-study-sticky-note--1"
              role="listitem"
            >
              <p>“It gave me a visual moving indicator of the item going to my shopping list”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--comment case-study-sticky-note--2"
              role="listitem"
            >
              <p>“I missed the animation on the first try but saw it on the second attempt.”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--highlight case-study-sticky-note--3"
              role="listitem"
            >
              <p>
                “I saw the image of the item going into the list, that’s how I knew where it
                went”.
              </p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--positive case-study-sticky-note--4"
              role="listitem"
            >
              <p>“I like the similar animations between each page”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--negative case-study-sticky-note--5"
              role="listitem"
            >
              <p>“If just because I tapped it doesn't mean I wanted to add it to my list.”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--positive case-study-sticky-note--6"
              role="listitem"
            >
              <p>“I can tell this item has been added to my list compared to the rest”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--positive case-study-sticky-note--7"
              role="listitem"
            >
              <p>“Exposing add to list button is more convenient than before”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--positive case-study-sticky-note--8"
              role="listitem"
            >
              <p>
                “It’s a good option to include because I can add two or three more from this
                page”
              </p>
            </blockquote>
          </div>
        </section>
        <section
          className="case-study-section case-study-section--outcome"
          aria-labelledby="outcome-heading"
        >
          <div className="case-study-copy">
            <h2 id="outcome-heading">Outcome</h2>
            <ul className="case-study-outcome-grid">
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">✅</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">Strong task completion</h3>
                  <p>
                    Adding from search was fully successful across both rounds, with high
                    satisfaction ratings. The in-flyer task improved after iteration, closing
                    the gap with search by round two.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">✨</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">
                    Visual feedback built confidence
                  </h3>
                  <p>
                    Users praised the animation, checkmark, and number badge for confirming
                    adds. Most noticed the item animation move into the List icon on the first
                    try, and the number badge beside the List icon became a key signal that an
                    item was saved.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">↩️</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">Removing items was intuitive</h3>
                  <p>
                    All participants identified ways to remove items from their list, whether by
                    deselecting in the flyer, using the checkmark, or navigating to the list. In
                    round two, most users spotted multiple removal paths without help.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">🚀</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">Round two refinements worked</h3>
                  <p>
                    The “Add to list” button, item animation, and quantity selector were well
                    understood. Users expanded the bottom sheet instinctively, found Share, and
                    the move to “Shop Now” helped separate adding to a list from shopping on the
                    retailer’s site.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card case-study-outcome-card--wide">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">🔢</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">
                    Quantity selector clarified list state
                  </h3>
                  <p>
                    In round two, all users understood the quantity selector, and most
                    recognized that seeing it on a search result meant the item was already on
                    their list. Several appreciated being able to adjust quantity directly from
                    search without opening the flyer.
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <figure className="case-study-visual case-study-visual--prototype">
            <AddToListPrototype />
            <figcaption>Try it yourself!</figcaption>
          </figure>
        </section>
        <figure className="case-study-visual case-study-visual--wide">
          <ZoomableImage
            className="case-study-image"
            src="/case-studies/project-two/images/Outcome.png"
            alt="Final add-to-list experience across search results, category pages, flyers, and product details, showing add, added, and quantity states."
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            Final add-to-list experience across search results, category pages, flyers, and
            product details.
          </figcaption>
        </figure>
        <section
          className="case-study-section case-study-section--explorations"
          aria-labelledby="explorations-heading"
        >
          <div className="case-study-copy">
            <h2 id="explorations-heading">UX explorations</h2>
            <p>
              The UX explored clearer add states, item quantity controls, list-level feedback,
              and confirmation patterns that help users understand when items have been added
              successfully.
            </p>
          </div>
          <div
            className="case-study-image-grid case-study-image-grid--explorations"
            aria-label="UX exploration visuals"
          >
            <figure className="case-study-visual case-study-visual--inline">
              <ZoomableImage
                className="case-study-image"
                src="/case-studies/project-two/images/Explore1.png"
                alt="In-flyer quick tips tooltip prompting users to tap and add an item to their list."
                loading="lazy"
                decoding="async"
              />
              <figcaption>In-flyer quick tips tooltip for adding items to your list.</figcaption>
            </figure>
            <figure className="case-study-visual case-study-visual--inline">
              <ZoomableImage
                className="case-study-image"
                src="/case-studies/project-two/images/Explore2.png"
                alt="Deal card explorations showing add, added, and quantity selector states."
                loading="lazy"
                decoding="async"
              />
              <figcaption>Add, added, and quantity states on deal cards.</figcaption>
            </figure>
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
              <strong>Benchmark earlier to simplify ideation:</strong>{" "}
              looking at common add-to-list patterns from other apps sooner would have narrowed
              the exploration space faster. Many of the final directions (explicit add states,
              quantity controls, and list feedback) already exist elsewhere, and starting from
              those conventions could have reduced the complexity of early ideation.
            </li>
            <li>
              <strong>Participant feedback shaped the second round:</strong>{" "}
              users praised exposed add controls and the ability to save multiple items from one
              screen, but some missed animations on a first pass and flagged accidental adds as
              a concern. Refinements like the quantity selector, clearer “Add to list” language,
              and separating add from “Shop Now” addressed those gaps before the work shipped as
              an experiment.
            </li>
          </ul>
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
