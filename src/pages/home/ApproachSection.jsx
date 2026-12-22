import { useEffect, useRef } from "react";
import { aiIntro, aiPractices, approachIntro, approachPrinciples } from "../../data/approach.js";
import { BadgeCheckIcon } from "../../components/ui/badge-check.jsx";
import { BlocksIcon } from "../../components/ui/blocks.jsx";
import { BotIcon } from "../../components/ui/bot.jsx";
import { CodeIcon } from "../../components/ui/code.jsx";
import { FileTextIcon } from "../../components/ui/file-text.jsx";
import { GitBranchIcon } from "../../components/ui/git-branch.jsx";
import { LayoutListIcon } from "../../components/ui/layout-list.jsx";
import { RouteIcon } from "../../components/ui/route.jsx";
import { TextSearchIcon } from "../../components/ui/text-search.jsx";
import { UserRoundGroupIcon } from "../../components/ui/user-round-group.jsx";
import { useReducedMotion } from "../../hooks/useMediaQuery.js";
import { DesignFlight } from "./DesignFlight.jsx";

const owningPractice = aiPractices.find((item) => item.title === "Owning the output");
const supportingPractices = aiPractices.filter((item) => item.title !== "Owning the output");

const principleIcons = {
  "Find the real problem": TextSearchIcon,
  "Decide what is worth testing": GitBranchIcon,
  "Design with product and engineering": UserRoundGroupIcon,
  "Design the system, not just the screen": BlocksIcon,
};

const aiIcons = {
  "Giving AI the right context": FileTextIcon,
  "Prototyping in real code": CodeIcon,
  "Faster research synthesis": LayoutListIcon,
  "Exploring more directions": RouteIcon,
  "Owning the output": BadgeCheckIcon,
};

function useHoverAnimation() {
  const hostRef = useRef(null);
  const iconRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const playAnimation = () => {
    if (!reducedMotion) iconRef.current?.startAnimation();
  };

  const stopAnimation = () => {
    iconRef.current?.stopAnimation();
  };

  useEffect(() => {
    if (reducedMotion) return undefined;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (canHover || !hostRef.current) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        iconRef.current?.startAnimation();
        observer.disconnect();
      },
      { threshold: 0.6 }
    );

    observer.observe(hostRef.current);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return { hostRef, iconRef, playAnimation, stopAnimation };
}

function ApproachPrinciple({ principle }) {
  const { hostRef, iconRef, playAnimation, stopAnimation } = useHoverAnimation();
  const Icon = principleIcons[principle.title];

  return (
    <article
      ref={hostRef}
      className="approach-bento__tile"
      onMouseEnter={playAnimation}
      onMouseLeave={stopAnimation}
    >
      <span className="approach-bento__icon" aria-hidden="true">
        <Icon ref={iconRef} size={24} />
      </span>
      <h3>{principle.title}</h3>
      <p>{principle.body}</p>
    </article>
  );
}

function AiPractice({ item, className }) {
  const { hostRef, iconRef, playAnimation, stopAnimation } = useHoverAnimation();
  const Icon = aiIcons[item.title];

  return (
    <li
      ref={hostRef}
      className={className}
      onMouseEnter={playAnimation}
      onMouseLeave={stopAnimation}
    >
      <span className="approach-bento__ai-icon" aria-hidden="true">
        <Icon ref={iconRef} size={22} />
      </span>
      <div>
        <h4>{item.title}</h4>
        <p>{item.body}</p>
      </div>
    </li>
  );
}

function AiApproachCard() {
  const { hostRef, iconRef, playAnimation, stopAnimation } = useHoverAnimation();

  return (
    <article className="approach-bento__tile approach-bento__tile--ai" aria-labelledby="ai-heading">
      <div ref={hostRef} onMouseEnter={playAnimation} onMouseLeave={stopAnimation}>
        <span className="approach-bento__icon" aria-hidden="true">
          <BotIcon ref={iconRef} size={24} />
        </span>
        <h3 id="ai-heading">How I work with AI</h3>
        <p>{aiIntro}</p>
      </div>
      <ul className="approach-bento__ai-list">
        {supportingPractices.map((item) => (
          <AiPractice key={item.title} item={item} />
        ))}
        {owningPractice && <AiPractice item={owningPractice} className="approach-bento__ai-own" />}
      </ul>
    </article>
  );
}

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
              <ApproachPrinciple key={principle.title} principle={principle} />
            ))}
          </div>
          <DesignFlight />
          <AiApproachCard />
        </div>
      </div>
    </section>
  );
}
