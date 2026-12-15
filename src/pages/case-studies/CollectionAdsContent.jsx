import { CollectionAdsPrototype } from "../../components/prototypes/CollectionAdsPrototype.jsx";
import { DecisionCarousel } from "../../components/case-study/DecisionCarousel.jsx";
import { ExplorationsCarousel } from "../../components/case-study/ExplorationsCarousel.jsx";
import { NextProject } from "../../components/case-study/NextProject.jsx";
import { ZoomableImage } from "../../components/case-study/ZoomableImage.jsx";

export function CollectionAdsContent() {
  return (
    <article className="case-study">
      <header className="case-study-header case-study-header--image case-study-header--project-one">
        <div className="container">
          <nav className="case-study-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>{" "}
            <span aria-hidden="true">→</span>{" "}
            <a href="/#work">Work</a>{" "}
            <span aria-hidden="true">→</span>{" "}
            <span>Replaced legacy banners with shoppable ads</span>
          </nav>
          <h1>Replaced legacy banners with shoppable ads</h1>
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
              Legacy banner ads hold revenue, at 0.29% CTR, but don't provide an interactive
              experience.
            </dd>
          </div>
          <div>
            <dt>Decision</dt>
            <dd>Create a shoppable ad format, featuring video or a banner and related items.</dd>
          </div>
          <div>
            <dt>Result</dt>
            <dd>
              Search and Browse ad pilots boosted ARPU (+71%) and CTR (+32%). Now slowly rolling
              out.
            </dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>Lead product designer, defining research, UX, and strategy.</dd>
          </div>
        </DecisionCarousel>
        <section className="case-study-overview" aria-labelledby="overview-heading">
          <div className="case-study-copy">
            <h2 id="overview-heading">Overview</h2>
            <p>
              In-App Collection Ads transformed Flipp's ad experience by replacing legacy,
              static Google Ad Manager (GAM) banners with a dynamic, video or display unit
              paired with an interactive shoppable carousel.
            </p>
            <p>
              As the lead product designer for this initiative, I led the end-to-end design
              strategy across two high-traffic app surfaces: Search and Browse. My focus was on
              driving higher ad engagement and CPM (Cost Per Impression) value for brand
              partners while establishing strict UX guardrails to protect core flyer browsing,
              user retention, and overall app health.
            </p>
          </div>
          <dl className="case-study-meta">
            <div>
              <dt>My contribution</dt>
              <dd>Product Strategy</dd>
              <dd>UX/UI Design</dd>
              <dd>User Research</dd>
            </div>
            <div>
              <dt>The team</dt>
              <dd>Product Designer (yours truly)</dd>
              <dd>UX Researcher</dd>
              <dd>Director of Product</dd>
              <dd>Product Manager</dd>
              <dd>Engineering Manager</dd>
              <dd>Software Engineer ×5</dd>
              <dd>Product Marketing</dd>
              <dd>Product Analytics</dd>
              <dd>Media Science</dd>
              <dd>QA</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>2025 to present</dd>
            </div>
          </dl>
        </section>
        <figure className="case-study-visual">
          <ZoomableImage
            className="case-study-image"
            src="/case-studies/project-one/Legacy%20vs%20Collection%20Ad.png"
            alt="Legacy GAM banner compared with Collection Ads video and shoppable carousel."
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            Collection Ads hero: legacy GAM banner vs. video + shoppable carousel.
          </figcaption>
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
              Flipp is a leading deal-discovery platform that helps millions of shoppers plan
              weekly grocery and retail purchases through digital flyers, search, and
              personalized deal feeds from local retailers.
            </p>
          </div>
        </section>
        <section className="case-study-section" aria-labelledby="problem-heading">
          <div className="case-study-copy">
            <h2 id="problem-heading">Problem</h2>
            <p>
              Flipp needed to move beyond legacy static Google Ad Manager (GAM) banners. They
              were reliable for revenue, but engagement was weak, with a baseline CTR
              (Click-through Rate) around 0.29%, and they couldn't showcase actionable,
              item-level deals directly inside the feed.
            </p>
            <p>
              The core design challenge was introducing high-impact, shoppable ads into Search
              and Browse without degrading flyer browsing, session depth, or retention. On
              Browse especially, new ad units would compete for feed real estate alongside
              premium flyer tiles, the product experience users come to Flipp for.
            </p>
          </div>
        </section>
        <section
          className="case-study-section case-study-section--split case-study-section--split-list"
          aria-labelledby="goal-heading"
        >
          <div className="case-study-copy">
            <h2 id="goal-heading">Goals</h2>
          </div>
          <ul className="case-study-list">
            <li>
              <strong>Business:</strong>{" "}
              Increase ad engagement and CPM (Cost Per Impression) value for brand partners
              through a native video and shoppable carousel format.
            </li>
            <li>
              <strong>User:</strong>{" "}
              Protect core flyer browsing and retention; ads should feel integrated into the
              feed, not disruptive to it.
            </li>
            <li>
              <strong>Design:</strong>{" "}
              Ship a cohesive shoppable ad experience across Search (high-intent) and Browse
              (discovery-first).
            </li>
            <li>
              <strong>Guardrails:</strong>{" "}
              Define ad system rules for slot placement, density, video behavior, and carousel
              interactions before scaling into high-traffic feed positions.
            </li>
          </ul>
        </section>
        <div className="case-study-image-grid" aria-label="Solution visuals">
          <figure className="case-study-visual case-study-visual--inline">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-one/Goals%201.png"
              alt="Standard Collection Ad format with Glad brand hero and three shoppable product cards."
              loading="lazy"
              decoding="async"
            />
            <figcaption>Standard format: video or display with shoppable carousel.</figcaption>
          </figure>
          <figure className="case-study-visual case-study-visual--inline">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-one/Goals%202.png"
              alt="Compact Collection Ad format with Glad brand creative beside a single shoppable product card."
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Compact format: reduced footprint with brand creative and product card.
            </figcaption>
          </figure>
        </div>
        <section className="case-study-section" aria-labelledby="solution-heading">
          <div className="case-study-copy">
            <h2 id="solution-heading">The solution</h2>
            <p>
              Collection Ads replace static banners with dynamic, in-feed units billed on a CPM
              (Cost Per Impression) basis and built around a shoppable carousel. Two format
              variants define the system: the{" "}
              <strong>standard format</strong>
              , pairing video or display with a 1–3 item carousel, and the{" "}
              <strong>compact format</strong>
              , a reduced-footprint variant currently in testing.
            </p>
            <p>The standard format launched across two primary surfaces:</p>
            <ul className="case-study-list">
              <li>
                Search: Positioned at slots 3 and 7 within Search results. Targeted by exact,
                competitive, and related keywords, this surface served high-intent shoppers and
                proved stable early on.
              </li>
              <li>
                Browse: Placed within high-value feed slots (slots 4–9), competing directly for
                real estate alongside Flipp's primary content: premium flyer tiles.
              </li>
              <li>
                Validation: Each slot was tested to align with user expectations, protect core
                flyer browsing and retention, and support overall app health while still
                advancing business and revenue goals.
              </li>
            </ul>
          </div>
        </section>
        <figure className="case-study-visual case-study-visual--wide">
          <ZoomableImage
            className="case-study-image"
            src="/case-studies/project-one/Solution.png"
            alt="Collection Ads in Search results and Browse feed, shown alongside organic flyer and product content."
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            Search and Browse feed placements: Collection Ads in context alongside flyer
            content.
          </figcaption>
        </figure>
        <section className="case-study-section" aria-labelledby="research-heading">
          <div className="case-study-copy">
            <h2 id="research-heading">User research</h2>
            <p>
              Because ads would ship into feed slots competing with core flyer content, we
              couldn't scale on intuition alone. Before launching across Search and Browse,
              Design and Research ran 7 unmoderated rounds via UserTesting.com with 84
              participants (casual, power, and browser personas) to validate engagement without
              harming retention.
            </p>
            <p>
              We tested video controls, item-card interactions, carousel card density, and
              alternative IAB formats (250×250 and 300×250).
            </p>
          </div>
        </section>
        <section className="case-study-research-plan" aria-label="Unmoderated testing plan">
          <div className="case-study-research-plan__cards">
            <article className="case-study-research-plan__card case-study-research-plan__card--search">
              <header className="case-study-research-plan__card-header">
                <span className="case-study-research-plan__card-index" aria-hidden="true">1</span>
                <div>
                  <p className="case-study-research-plan__card-surface">Search</p>
                  <h4 className="case-study-research-plan__card-title">Initial discovery</h4>
                </div>
              </header>
              <p className="case-study-research-plan__card-copy">
                Evaluated preferences for video controls, item card interactions, and the
                integrated experience.
              </p>
            </article>
            <article className="case-study-research-plan__card case-study-research-plan__card--search">
              <header className="case-study-research-plan__card-header">
                <span className="case-study-research-plan__card-index" aria-hidden="true">2</span>
                <div>
                  <p className="case-study-research-plan__card-surface">Search</p>
                  <h4 className="case-study-research-plan__card-title">Iteration review</h4>
                </div>
              </header>
              <p className="case-study-research-plan__card-copy">
                Tested reactions to design iterations and expectations for the integrated video
                and item experience.
              </p>
            </article>
            <article className="case-study-research-plan__card case-study-research-plan__card--search">
              <header className="case-study-research-plan__card-header">
                <span className="case-study-research-plan__card-index" aria-hidden="true">3</span>
                <div>
                  <p className="case-study-research-plan__card-surface">Search</p>
                  <h4 className="case-study-research-plan__card-title">Scenario review</h4>
                </div>
              </header>
              <p className="case-study-research-plan__card-copy">
                Tested layout iterations, including SSD items at top and sponsored video in slot
                five, to refine the video and item experience.
              </p>
            </article>
            <article className="case-study-research-plan__card case-study-research-plan__card--search">
              <header className="case-study-research-plan__card-header">
                <span className="case-study-research-plan__card-index" aria-hidden="true">4</span>
                <div>
                  <p className="case-study-research-plan__card-surface">Search</p>
                  <h4 className="case-study-research-plan__card-title">
                    IAB 250×250 alternate format
                  </h4>
                </div>
              </header>
              <p className="case-study-research-plan__card-copy">
                Evaluated reaction and interaction preferences for the new IAB carousel ad
                format.
              </p>
            </article>
            <article className="case-study-research-plan__card case-study-research-plan__card--browse">
              <header className="case-study-research-plan__card-header">
                <span className="case-study-research-plan__card-index" aria-hidden="true">1</span>
                <div>
                  <p className="case-study-research-plan__card-surface">Browse</p>
                  <h4 className="case-study-research-plan__card-title">Initial discovery</h4>
                </div>
              </header>
              <p className="case-study-research-plan__card-copy">
                Evaluated placement, frequency, and visual design of Sponsored Display variants
                in Browse.
              </p>
            </article>
            <article className="case-study-research-plan__card case-study-research-plan__card--browse">
              <header className="case-study-research-plan__card-header">
                <span className="case-study-research-plan__card-index" aria-hidden="true">2</span>
                <div>
                  <p className="case-study-research-plan__card-surface">Browse</p>
                  <h4 className="case-study-research-plan__card-title">Visual impact</h4>
                </div>
              </header>
              <p className="case-study-research-plan__card-copy">
                Measured how quickly users process item card details and whether the reduced
                footprint felt less disruptive.
              </p>
            </article>
            <article className="case-study-research-plan__card case-study-research-plan__card--browse">
              <header className="case-study-research-plan__card-header">
                <span className="case-study-research-plan__card-index" aria-hidden="true">3</span>
                <div>
                  <p className="case-study-research-plan__card-surface">Browse</p>
                  <h4 className="case-study-research-plan__card-title">300×250 format</h4>
                </div>
              </header>
              <p className="case-study-research-plan__card-copy">
                Evaluated reaction and interaction preferences for the new IAB carousel ad
                format.
              </p>
            </article>
          </div>
        </section>
        <section className="case-study-feedback-board" aria-label="User feedback">
          <header className="case-study-feedback-board__header">
            <h2>User feedback</h2>
            <div className="case-study-feedback-board__intro">
              <p>Highlights from unmoderated sessions across Search and Browse testing rounds.</p>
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
              <p>“I don't mind sponsored results when there are savings.”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--comment case-study-sticky-note--2"
              role="listitem"
            >
              <p>“The red prices stick out as the deals.”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--highlight case-study-sticky-note--3"
              role="listitem"
            >
              <p>“Huge image, heavy branding, not much else.”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--positive case-study-sticky-note--4"
              role="listitem"
            >
              <p>“I tapped the carousel because items looked on sale.”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--negative case-study-sticky-note--5"
              role="listitem"
            >
              <p>“The ad takes up too much of the page.”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--positive case-study-sticky-note--6"
              role="listitem"
            >
              <p>“Less intrusive than ads on other sites.”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--comment case-study-sticky-note--7"
              role="listitem"
            >
              <p>“I'm here to find stuff, not watch videos.”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--negative case-study-sticky-note--8"
              role="listitem"
            >
              <p>“Moving images signal ads, so I ignore them.”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--comment case-study-sticky-note--9"
              role="listitem"
            >
              <p>“Right in the middle where I'd expect it.”</p>
            </blockquote>
            <blockquote
              className="case-study-sticky-note case-study-sticky-note--positive case-study-sticky-note--10"
              role="listitem"
            >
              <p>“Muted by default, and I'd turn it off anyway.”</p>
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
                <span className="case-study-outcome-card__emoji" aria-hidden="true">📈</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">
                    A native ad product replaced legacy banners
                  </h3>
                  <p>
                    Collection Ads moved Flipp from static GAM banners to a CPM (Cost Per
                    Impression)-billed, in-feed format with video or display plus a shoppable
                    1–3 item carousel, giving brand partners item-level storytelling the legacy
                    unit couldn't support.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">🔍</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">
                    Search launched and scaled first
                  </h3>
                  <p>
                    Search placements at slots 3 and 7 shipped ahead of Browse and proved stable
                    with high-intent shoppers, creating a validated foundation before expanding
                    into the more sensitive Browse feed.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">🛡️</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">
                    Research-backed guardrails shipped
                  </h3>
                  <p>
                    Seven rounds of testing across 84 participants codified core rules: muted
                    video by default, carousel density limits, specific slot placement, and
                    tighter Browse footprints to reduce feed disruption.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">🛒</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">
                    Shoppable carousel drove engagement
                  </h3>
                  <p>
                    Users interacted with the carousel when deals were visually clear: red
                    pricing and sale cues made the unit feel relevant rather than purely
                    promotional, aligning ad value with Flipp's deal-discovery mission.
                  </p>
                </div>
              </li>
              <li className="case-study-outcome-card case-study-outcome-card--wide">
                <span className="case-study-outcome-card__emoji" aria-hidden="true">🧭</span>
                <div className="case-study-outcome-card__body">
                  <h3 className="case-study-outcome-card__title">
                    Browse expanded with retention guardrails intact
                  </h3>
                  <p>
                    Browse rolled out to high-value feed slots (4–9) with stricter visual and
                    placement standards informed by Visual Impact and format testing, balancing
                    monetization in direct competition with premium flyer tiles while keeping
                    the feed usable for core shopping behavior.
                  </p>
                </div>
              </li>
            </ul>
            <article className="case-study-production-card" aria-label="Production results">
              <header className="case-study-production-card__header">
                <h3 className="case-study-production-card__heading">Production results</h3>
                <p className="case-study-production-card__context">
                  Standard format · ~2.3M users per A/B test. Compact format in testing, not
                  included.
                </p>
              </header>
              <div className="case-study-production-card__body">
                <ul className="case-study-outcome-grid case-study-outcome-grid--production">
                  <li className="case-study-outcome-card">
                    <span className="case-study-outcome-card__emoji" aria-hidden="true">🔍</span>
                    <div className="case-study-outcome-card__body">
                      <h4 className="case-study-outcome-card__title">
                        Search delivered accretive lift
                      </h4>
                      <p>
                        Brand campaigns drove{" "}
                        <strong>+71% ARPU</strong>{" "}
                        with a monitored{" "}
                        <strong>~3% dip</strong>{" "}
                        in premium flyer clicks. Carousel CTR reached{" "}
                        <strong>≈0.6%</strong>
                        , the benchmark Browse was expected to beat.
                      </p>
                    </div>
                  </li>
                  <li className="case-study-outcome-card">
                    <span className="case-study-outcome-card__emoji" aria-hidden="true">🛒</span>
                    <div className="case-study-outcome-card__body">
                      <h4 className="case-study-outcome-card__title">
                        Browse Test 2 lifted engagement
                      </h4>
                      <p>
                        Lifts of{" "}
                        <strong>+27.7% clicks/user</strong>
                        ,{" "}
                        <strong>CTR +32%</strong>
                        , and{" "}
                        <strong>+108% carousel + FBP (Flipp Branded Page) CTR</strong>{" "}
                        landed alongside near-flat retention guardrails. Viewability at{" "}
                        <strong>29%</strong>{" "}
                        vs.{" "}
                        <strong>44%</strong>{" "}
                        control blocked a broad rollout.
                      </p>
                    </div>
                  </li>
                  <li className="case-study-outcome-card case-study-outcome-card--wide">
                    <span className="case-study-outcome-card__emoji" aria-hidden="true">📊</span>
                    <div className="case-study-outcome-card__body">
                      <h4 className="case-study-outcome-card__title">
                        Two surfaces, two paths forward
                      </h4>
                      <p>
                        Search has been accretive with retention guardrails holding steady under
                        monitoring. Browse delivered strong engagement with near-flat retention
                        metrics, and compact format testing is building on those results to
                        refine footprint and unlock broader rollout.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </section>
        <section
          className="case-study-section case-study-section--design"
          aria-labelledby="design-heading"
        >
          <h2 id="design-heading" className="case-study-section--design__heading">Design</h2>
          <div className="case-study-design__intro">
            <p>
              Research findings directly shaped the standard format's shipped UI, including slot
              placement, video behavior, carousel density, and surface-specific layouts for
              Search and Browse. Each variant was designed to feel native in-feed while making
              deals scannable at a glance.
            </p>
            <p>
              On Search, the unit paired video or display with a shoppable carousel beneath,
              optimized for high-intent keyword context at slots 3 and 7. Browse used a tighter
              footprint for slots 4–9, with item cards tuned for faster scanning so the ad
              didn't compete visually with premium flyer tiles.
            </p>
          </div>
          <div className="case-study-design__detail">
            <ul className="case-study-list">
              <li>
                <strong>Video:</strong>{" "}
                Autoplay muted by default, with explicit controls, addressing the top retention
                concern from testing.
              </li>
              <li>
                <strong>Carousel:</strong>{" "}
                1–3 item slots with sale-forward pricing (red price, deal cues) to match how
                users already scan Flipp feeds.
              </li>
              <li>
                <strong>Guardrails:</strong>{" "}
                Sponsored labeling, density caps, and surface-specific slot rules codified into
                the ad system before Browse scaled.
              </li>
            </ul>
            <figure className="case-study-visual case-study-visual--inline">
              <ZoomableImage
                className="case-study-image"
                src="/case-studies/project-one/Design%201.png"
                alt="Collection Ads UI showing Kraft sponsored unit with muted video controls and shoppable carousel items."
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                Collection Ads UI: muted video controls, sponsored labeling, and shoppable
                carousel.
              </figcaption>
            </figure>
          </div>
          <figure className="case-study-visual case-study-visual--prototype">
            <CollectionAdsPrototype />
            <figcaption>Try it yourself!</figcaption>
          </figure>
        </section>
        <div className="case-study-image-grid" aria-label="Design visuals">
          <figure className="case-study-visual case-study-visual--inline">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-one/Design%202.png"
              alt="Search Collection Ad with muted video and a single featured Crayola product card."
              loading="lazy"
              decoding="async"
            />
            <figcaption>Search variant: video with single featured product card.</figcaption>
          </figure>
          <figure className="case-study-visual case-study-visual--inline">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-one/Design%203.png"
              alt="Standard Collection Ad carousel with three Glad products across Walmart, Canadian Tire, and RONA."
              loading="lazy"
              decoding="async"
            />
            <figcaption>Standard carousel: up to three shoppable retailer items.</figcaption>
          </figure>
        </div>
        <div className="case-study-image-grid" aria-label="Design visuals continued">
          <figure className="case-study-visual case-study-visual--inline">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-one/Design%204.png"
              alt="Browse Collection Ad with Sobeys sponsored flyer carousel and product grid below."
              loading="lazy"
              decoding="async"
            />
            <figcaption>Browse variant: sponsored flyer tile with product grid.</figcaption>
          </figure>
          <figure className="case-study-visual case-study-visual--inline">
            <ZoomableImage
              className="case-study-image"
              src="/case-studies/project-one/Design%205.png"
              alt="Search Collection Ad carousel with Explore deals across multiple stores CTA."
              loading="lazy"
              decoding="async"
            />
            <figcaption>Compact format with video, includes CTA section.</figcaption>
          </figure>
        </div>
        <section
          className="case-study-section case-study-section--explorations"
          aria-labelledby="explorations-heading"
        >
          <div className="case-study-copy">
            <h2 id="explorations-heading">Explorations</h2>
            <p>
              Iterations tested item card sizes, video layouts, and full feed compositions
              across Search and Browse, from one to three item slots and alternate IAB formats
              to complete layout shifts. Research settled on the standard format: a native
              in-feed unit with a shoppable carousel, muted video, and surface-specific Search
              and Browse treatments. A compact format is now in testing separately to address
              Browse footprint and viewability gaps.
            </p>
          </div>
          <ExplorationsCarousel label="Design exploration visuals">
            <figure className="case-study-visual case-study-explorations-carousel__slide">
              <ZoomableImage
                className="case-study-image"
                src="/case-studies/project-one/Explore%201.png"
                alt="Search layout explorations comparing carousel density and product card arrangements."
                loading="lazy"
                decoding="async"
              />
              <figcaption>Search slot and layout explorations.</figcaption>
            </figure>
            <figure className="case-study-visual case-study-explorations-carousel__slide">
              <ZoomableImage
                className="case-study-image"
                src="/case-studies/project-one/Explore%202.png"
                alt="Browse feed explorations with Canadian Tire sponsored placement and Explore product cards."
                loading="lazy"
                decoding="async"
              />
              <figcaption>In flyer and browse compact item cards.</figcaption>
            </figure>
            <figure className="case-study-visual case-study-explorations-carousel__slide">
              <ZoomableImage
                className="case-study-image"
                src="/case-studies/project-one/Explore%203.png"
                alt="Compact Glad Collection Ad exploration in the Browse feed."
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                Alternative compact format design attempting to organize content better.
              </figcaption>
            </figure>
          </ExplorationsCarousel>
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
              <strong>Research only drives decisions when the team is educated on it:</strong>{" "}
              translating findings into clear recommendations for product, media science, and
              engineering helped research shape slot rules, video behavior, and format calls
              instead of sitting in a report.
            </li>
            <li>
              <strong>Ad guidelines are the daily defense of user experience:</strong>{" "}
              documented standards for muted video, density limits, and slot placement gave
              Design a consistent way to evaluate new asks and protect flyer browsing as
              Collection Ads expanded through Browse.
            </li>
            <li>
              <strong>A real beta would have opened more room to experiment:</strong>{" "}
              unmoderated testing answered directional questions, but iterating in production
              feed slots carried revenue and retention risk. A controlled beta would have
              allowed bolder exploration first.
            </li>
            <li>
              <strong>Replacing reliable revenue created real product tension:</strong>{" "}
              GAM banners were predictable but low-performing. Collection Ads promised higher
              CPM, but had to prove itself in live slots without hurting retention, balancing
              monetization pressure with strict UX guardrails.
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
