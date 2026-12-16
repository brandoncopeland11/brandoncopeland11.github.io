import { SiteFooter } from "../../components/layout/SiteFooter.jsx";
import { SiteHeader } from "../../components/layout/SiteHeader.jsx";
import { Story } from "../../components/story/Story.jsx";
import { useInitialHashScroll } from "../../hooks/useInitialHashScroll.js";
import { useScrollReveal } from "../../hooks/useScrollReveal.js";
import { AboutSection } from "./AboutSection.jsx";
import { ApproachSection } from "./ApproachSection.jsx";
import { Hero } from "./Hero.jsx";
import { MediumSection } from "./MediumSection.jsx";
import { WorkSection } from "./WorkSection.jsx";

export function HomePage() {
  useInitialHashScroll({ ignore: ["#story"] });
  useScrollReveal();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader isHome />
      <main id="main">
        <div className="hero-work-cluster">
          <Hero />
          <WorkSection />
        </div>
        <ApproachSection />
        <MediumSection />
        <AboutSection />
      </main>
      <SiteFooter />
      <Story />
    </>
  );
}
