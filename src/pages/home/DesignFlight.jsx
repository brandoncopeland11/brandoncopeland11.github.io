import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useMediaQuery.js";

const VIEWBOX = { x: 0, y: 28, width: 1200, height: 216 };

const LOOP_PATH =
  "M 42 168 C 88 168, 108 74, 176 70 C 244 66, 262 156, 328 172 C 378 186, 286 214, 236 162 C 196 122, 262 92, 322 102 C 392 114, 424 206, 500 190 C 572 174, 596 68, 676 76 C 748 84, 768 196, 842 180 C 902 168, 812 124, 764 146 C 716 168, 792 220, 876 194 C 956 168, 1004 86, 1084 104 C 1136 116, 1156 146, 1170 140";

const SHORT_PATH =
  "M 46 172 C 92 172, 118 76, 196 72 C 274 68, 286 154, 348 172 C 400 186, 318 216, 286 166 C 258 124, 332 98, 404 112 C 478 126, 520 198, 598 188 C 676 178, 700 76, 782 72 C 864 68, 872 154, 934 174 C 986 190, 910 218, 878 170 C 850 130, 924 104, 996 114 C 1064 124, 1112 88, 1154 104 C 1170 112, 1176 132, 1174 140";

const RESEARCH_PATH =
  "M 46 168 C 90 168, 112 74, 184 70 C 256 66, 274 148, 336 166 C 386 180, 308 212, 274 164 C 244 124, 318 96, 388 110 C 460 124, 492 198, 566 188 C 640 178, 662 78, 740 74 C 818 70, 832 152, 892 172 C 942 188, 868 216, 836 168 C 808 128, 882 102, 952 112 C 1020 122, 1074 84, 1122 100 C 1152 110, 1168 132, 1174 140";

const STAGES = [
  { id: "problem", label: "Problem", x: 42, y: 168, side: "below" },
  { id: "research", label: "Research", x: 192.99, y: 71.04, side: "above" },
  { id: "ideation", label: "Ideation", x: 383.97, y: 135.03, labelX: 400, labelY: 128, anchor: "start" },
  { id: "prototype", label: "Prototype", x: 507.04, y: 188.11, side: "below" },
  { id: "test", label: "Test", x: 656.06, y: 76.4, side: "above" },
  { id: "iterate", label: "Iterate", x: 825, y: 201.05, side: "below" },
  { id: "develop", label: "Develop", x: 1037.11, y: 104.48, side: "above" },
  { id: "ship", label: "Ship", x: 1170, y: 140, side: "below" },
];

const TRIPS = [
  [
    "problem",
    "research",
    "ideation",
    "research",
    "prototype",
    "test",
    "iterate",
    "prototype",
    "test",
    "iterate",
    "develop",
    "ship",
  ],
  ["problem", "ideation", "prototype", "develop", "ship"],
  ["problem", "research", "ideation", "prototype", "develop", "ship"],
];

const SHORT_STAGES = [
  { id: "problem", label: "Problem", x: 46, y: 172, side: "below" },
  { id: "ideation", label: "Ideation", x: 405.92, y: 112.38, side: "above" },
  { id: "prototype", label: "Prototype", x: 598, y: 188, side: "below" },
  { id: "develop", label: "Develop", x: 995.02, y: 113.87, side: "above" },
  { id: "ship", label: "Ship", x: 1174, y: 140, side: "below" },
];

const RESEARCH_STAGES = [
  { id: "problem", label: "Problem", x: 46, y: 168, side: "below" },
  { id: "research", label: "Research", x: 182.01, y: 70.13, side: "above" },
  { id: "ideation", label: "Ideation", x: 388.96, y: 110.19, side: "above" },
  { id: "prototype", label: "Prototype", x: 566, y: 188, side: "below" },
  { id: "develop", label: "Develop", x: 952, y: 112, side: "above" },
  { id: "ship", label: "Ship", x: 1174, y: 140, side: "below" },
];

const TRAVEL_SPEED = 0.32;
const MIN_TRAVEL_MS = 900;
const DWELL_MS = 960;
const END_PAUSE_MS = 1280;
const FADE_MS = 400;
const RESHUFFLE_MS = 760;
const PATH_SAMPLES = 240;
const FOLLOW_PAD = 72;

function stageById(id) {
  return STAGES.find((stage) => stage.id === id);
}

function nearestLength(path, stage) {
  const length = path.getTotalLength();
  let best = 0;
  let bestDistance = Infinity;
  const consider = (at) => {
    const point = path.getPointAtLength(at);
    const distance = (point.x - stage.x) ** 2 + (point.y - stage.y) ** 2;
    if (distance < bestDistance) {
      bestDistance = distance;
      best = at;
    }
  };
  const samples = 800;
  for (let sample = 0; sample <= samples; sample += 1) {
    consider((length * sample) / samples);
  }
  let span = length / samples;
  for (let step = 0; step < 10; step += 1) {
    consider(Math.max(0, best - span));
    consider(Math.min(length, best + span));
    span /= 2;
  }
  return best;
}

function layoutForTrip(tripIndex) {
  const visits = TRIPS[tripIndex];
  if (tripIndex === 1) return { path: SHORT_PATH, stages: SHORT_STAGES, visits };
  if (tripIndex === 2) return { path: RESEARCH_PATH, stages: RESEARCH_STAGES, visits };
  return { path: LOOP_PATH, stages: STAGES, visits };
}

function poseFromStage(stage, opacity = 1) {
  return {
    id: stage.id,
    label: stage.label,
    x: stage.x,
    y: stage.y,
    labelX: stage.labelX ?? stage.x,
    labelY: stage.labelY ?? (stage.side === "above" ? stage.y - 16 : stage.y + 26),
    anchor: stage.anchor ?? "middle",
    opacity,
  };
}

function posesForLayout(layout, previous = []) {
  const byId = Object.fromEntries(layout.stages.map((stage) => [stage.id, stage]));
  const prior = Object.fromEntries(previous.map((pose) => [pose.id, pose]));
  return STAGES.map((base) => {
    const stage = byId[base.id];
    if (stage) return poseFromStage(stage, 1);
    const kept = prior[base.id] ?? poseFromStage(base, 0);
    return { ...kept, label: base.label, opacity: 0 };
  });
}

function ease(progress) {
  return 0.5 - Math.cos(progress * Math.PI) / 2;
}

function labelCenter(pose, width) {
  if (pose.anchor === "start") return pose.labelX + width / 2;
  if (pose.anchor === "end") return pose.labelX - width / 2;
  return pose.labelX;
}

function samplePath(svg, d, count) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  svg.appendChild(path);
  const length = path.getTotalLength();
  const points = [];
  for (let index = 0; index <= count; index += 1) {
    const point = path.getPointAtLength((length * index) / count);
    points.push({ x: point.x, y: point.y });
  }
  path.remove();
  return points;
}

function pathFromPoints(points) {
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(" ");
}

function mixPoints(fromPoints, toPoints, progress) {
  return fromPoints.map((point, index) => ({
    x: point.x + (toPoints[index].x - point.x) * progress,
    y: point.y + (toPoints[index].y - point.y) * progress,
  }));
}

export function DesignFlight() {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef(null);
  const pathRef = useRef(null);
  const trailRef = useRef(null);
  const flyRef = useRef(null);
  const scrollerRef = useRef(null);
  const svgRef = useRef(null);
  const dotRefs = useRef({});
  const labelRefs = useRef({});
  const stopRefs = useRef({});
  const userScrollUntil = useRef(0);
  const firstTrip = useRef(true);
  const drawnPathRef = useRef(LOOP_PATH);
  const posesRef = useRef(posesForLayout(layoutForTrip(0)));
  const [tripIndex, setTripIndex] = useState(0);
  const [drawnPath, setDrawnPath] = useState(LOOP_PATH);
  const [poses, setPoses] = useState(posesRef.current);
  const [activeId, setActiveId] = useState(reduceMotion ? "ship" : "problem");
  const [inView, setInView] = useState(false);
  const [scrollCue, setScrollCue] = useState({ left: false, right: false });
  const layout = layoutForTrip(reduceMotion ? 0 : tripIndex);

  const updateScrollCue = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const max = scroller.scrollWidth - scroller.clientWidth;
    const next = {
      left: scroller.scrollLeft > 4,
      right: max > 4 && scroller.scrollLeft < max - 4,
    };
    setScrollCue((current) =>
      current.left === next.left && current.right === next.right ? current : next
    );
  };

  const followMarker = (x) => {
    const scroller = scrollerRef.current;
    const svg = svgRef.current;
    if (!scroller || !svg || performance.now() < userScrollUntil.current) return;
    const overflow = scroller.scrollWidth - scroller.clientWidth;
    if (overflow <= 4) return;
    const scale = svg.getBoundingClientRect().width / VIEWBOX.width;
    const markerX = x * scale;
    const viewLeft = scroller.scrollLeft;
    const viewRight = viewLeft + scroller.clientWidth;
    if (markerX < viewLeft + FOLLOW_PAD) {
      scroller.scrollLeft = Math.max(0, markerX - FOLLOW_PAD);
    } else if (markerX > viewRight - FOLLOW_PAD) {
      scroller.scrollLeft = Math.min(overflow, markerX - scroller.clientWidth + FOLLOW_PAD);
    }
    updateScrollCue();
  };

  const paintPath = (nextPath) => {
    drawnPathRef.current = nextPath;
    setDrawnPath(nextPath);
    pathRef.current?.setAttribute("d", nextPath);
    trailRef.current?.setAttribute("d", nextPath);
  };

  const paintPoses = (nextPoses) => {
    posesRef.current = nextPoses;
    nextPoses.forEach((pose) => {
      const stop = stopRefs.current[pose.id];
      const dot = dotRefs.current[pose.id];
      const label = labelRefs.current[pose.id];
      if (stop) {
        stop.setAttribute("opacity", String(pose.opacity));
        stop.setAttribute("aria-hidden", pose.opacity < 0.05 ? "true" : "false");
      }
      if (dot) {
        dot.setAttribute("cx", String(pose.x));
        dot.setAttribute("cy", String(pose.y));
      }
      if (label) {
        label.setAttribute("x", String(pose.labelX));
        label.setAttribute("y", String(pose.labelY));
        label.setAttribute("text-anchor", pose.anchor);
      }
    });
  };

  useLayoutEffect(() => {
    const path = pathRef.current;
    const trail = trailRef.current;
    const marker = flyRef.current;
    if (path && trail) {
      const length = path.getTotalLength();
      trail.style.strokeDasharray = `${length}`;
      trail.style.strokeDashoffset = reduceMotion ? "0" : `${length}`;
      if (reduceMotion) {
        path.style.opacity = "1";
        trail.style.opacity = "1";
      }
    }
    if (marker && !marker.hasAttribute("cx")) {
      marker.setAttribute("cx", String(layout.stages[0].x));
      marker.setAttribute("cy", String(layout.stages[0].y));
    }
    updateScrollCue();
  }, [reduceMotion]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;

    const onScroll = () => updateScrollCue();
    const onUserScroll = () => {
      userScrollUntil.current = performance.now() + 1600;
      updateScrollCue();
    };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    scroller.addEventListener("pointerdown", onUserScroll);
    scroller.addEventListener("wheel", onUserScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateScrollCue();
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      scroller.removeEventListener("pointerdown", onUserScroll);
      scroller.removeEventListener("wheel", onUserScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      const next = posesForLayout(layoutForTrip(0));
      posesRef.current = next;
      setPoses(next);
      setActiveId("ship");
      const path = pathRef.current;
      const trail = trailRef.current;
      if (path && trail) {
        paintPath(LOOP_PATH);
        setDrawnPath(LOOP_PATH);
        const length = path.getTotalLength();
        trail.style.strokeDasharray = `${length}`;
        trail.style.strokeDashoffset = "0";
        path.style.opacity = "1";
        trail.style.opacity = "1";
      }
      return undefined;
    }

    const path = pathRef.current;
    const trail = trailRef.current;
    const svg = svgRef.current;
    if (!path || !trail || !svg || !inView) return undefined;

    const trip = layoutForTrip(tripIndex);
    const fromPath = drawnPathRef.current;
    const morphing = fromPath !== trip.path;
    const fromPoints = morphing ? samplePath(svg, fromPath, PATH_SAMPLES) : null;
    const toPoints = morphing ? samplePath(svg, trip.path, PATH_SAMPLES) : null;
    let length = path.getTotalLength();
    let stops = morphing
      ? []
      : trip.stages.map((stage) => ({ ...stage, at: nearestLength(path, stage) }));

    const stopFor = (id) => stops.find((stage) => stage.id === id);
    const visits = trip.visits;
    const fromPoses = posesRef.current;
    const toPoses = posesForLayout(trip, fromPoses);
    const widths = Object.fromEntries(
      STAGES.map((stage) => {
        const label = labelRefs.current[stage.id];
        return [stage.id, label ? label.getComputedTextLength() : 0];
      })
    );
    let frame = 0;
    let cancelled = false;
    let visitIndex = 0;
    let phase = firstTrip.current ? "dwell" : "reshuffle";
    firstTrip.current = false;
    let phaseStarted = performance.now();
    let from = morphing ? 0 : stopFor(visits[0]).at;
    let to = from;
    let travelMs = MIN_TRAVEL_MS;

    const placeMarker = (at, opacity = 1, stage = null) => {
      const node = flyRef.current;
      const point = path.getPointAtLength(at);
      const x = stage ? stage.x : point.x;
      const y = stage ? stage.y : point.y;
      if (node) {
        node.setAttribute("cx", String(x));
        node.setAttribute("cy", String(y));
        node.style.opacity = String(opacity);
      }
      trail.style.strokeDashoffset = String(Math.max(0, length - at));
      followMarker(x);
    };

    const placeAtStop = (id, opacity = 1) => {
      const stage = stopFor(id);
      placeMarker(stage.at, opacity, stage);
    };

    const settlePath = () => {
      paintPath(trip.path);
      setDrawnPath(trip.path);
      length = path.getTotalLength();
      trail.style.strokeDasharray = `${length}`;
      trail.style.strokeDashoffset = `${length}`;
      stops = trip.stages.map((stage) => ({ ...stage, at: nearestLength(path, stage) }));
      from = stopFor(visits[0]).at;
      to = from;
    };

    setActiveId(phase === "dwell" ? visits[0] : null);
    path.style.opacity = "1";
    if (phase === "dwell") {
      placeAtStop(visits[0], 1);
      trail.style.opacity = "1";
    } else {
      trail.style.opacity = "0";
      if (flyRef.current) flyRef.current.style.opacity = "0";
      paintPoses(fromPoses);
      if (!morphing) settlePath();
    }

    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - phaseStarted;

      if (phase === "reshuffle") {
        const progress = Math.min(1, elapsed / RESHUFFLE_MS);
        const nextPoses = fromPoses.map((pose, index) => {
          const target = toPoses[index];
          const delay = index * 18;
          const local = ease(Math.min(1, Math.max(0, (elapsed - delay) / (RESHUFFLE_MS - 126))));
          const width = widths[pose.id] || 0;
          return {
            ...target,
            x: pose.x + (target.x - pose.x) * local,
            y: pose.y + (target.y - pose.y) * local,
            labelX: labelCenter(pose, width) + (labelCenter(target, width) - labelCenter(pose, width)) * local,
            labelY: pose.labelY + (target.labelY - pose.labelY) * local,
            anchor: "middle",
            opacity: pose.opacity + (target.opacity - pose.opacity) * local,
          };
        });
        paintPoses(nextPoses);
        if (morphing) paintPath(pathFromPoints(mixPoints(fromPoints, toPoints, ease(progress))));
        if (progress >= 1) {
          paintPoses(toPoses);
          setPoses(toPoses);
          settlePath();
          phase = "fade-in";
          phaseStarted = now;
        }
      } else if (phase === "dwell") {
        const dwell = visitIndex === visits.length - 1 ? END_PAUSE_MS : DWELL_MS;
        if (elapsed >= dwell) {
          if (visitIndex === visits.length - 1) {
            phase = "fade-out";
            phaseStarted = now;
            setActiveId(null);
          } else {
            const nextIndex = visitIndex + 1;
            from = stopFor(visits[visitIndex]).at;
            to = stopFor(visits[nextIndex]).at;
            travelMs = Math.max(MIN_TRAVEL_MS, Math.abs(to - from) / TRAVEL_SPEED);
            visitIndex = nextIndex;
            phase = "travel";
            phaseStarted = now;
            setActiveId(null);
          }
        }
      } else if (phase === "travel") {
        const progress = Math.min(1, elapsed / travelMs);
        const eased = ease(progress);
        const at = from + (to - from) * eased;
        placeMarker(at);
        trail.style.opacity = "1";
        if (progress >= 1) {
          phase = "dwell";
          phaseStarted = now;
          setActiveId(visits[visitIndex]);
          placeAtStop(visits[visitIndex]);
        }
      } else if (phase === "fade-out") {
        const progress = Math.min(1, elapsed / FADE_MS);
        const opacity = 1 - progress;
        placeAtStop("ship", opacity);
        trail.style.opacity = String(opacity);
        if (progress >= 1) {
          if (scrollerRef.current) scrollerRef.current.scrollLeft = 0;
          setTripIndex((current) => (current + 1) % TRIPS.length);
        }
      } else if (phase === "fade-in") {
        const progress = Math.min(1, elapsed / FADE_MS);
        path.style.opacity = "1";
        placeAtStop(visits[0], progress);
        trail.style.opacity = String(progress);
        if (progress >= 1) {
          phase = "dwell";
          phaseStarted = now;
          setActiveId(visits[0]);
          placeAtStop(visits[0], 1);
        }
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [inView, reduceMotion, tripIndex]);

  const scrollerClass = [
    "design-flight__scroller",
    scrollCue.left ? "is-scroll-left" : "",
    scrollCue.right ? "is-scroll-right" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const shownPoses = reduceMotion ? posesForLayout(layoutForTrip(0)) : poses;

  return (
    <figure ref={rootRef} className="design-flight" data-trip={reduceMotion ? 0 : tripIndex}>
      <div className="design-flight__panel">
        <div className="design-flight__heading">
          <p className="design-flight__title">The process is never linear, and the steps can change.</p>
        </div>
        <div ref={scrollerRef} className={scrollerClass}>
          <div className="design-flight__stage">
            <svg
              ref={svgRef}
              className="design-flight__svg"
              viewBox={`${VIEWBOX.x} ${VIEWBOX.y} ${VIEWBOX.width} ${VIEWBOX.height}`}
              role="img"
              aria-labelledby="design-flight-title"
            >
              <title id="design-flight-title">
                Three trips through the design stages. One loops back through research, prototype, test,
                and iterate. One goes from problem to ideation, prototype, develop, and ship. One adds
                research before ideation.
              </title>
              <path
                ref={pathRef}
                className="design-flight__path"
                d={reduceMotion ? LOOP_PATH : drawnPathRef.current}
              />
              <path
                ref={trailRef}
                className="design-flight__trail"
                d={reduceMotion ? LOOP_PATH : drawnPathRef.current}
              />
              {shownPoses.map((pose) => (
                <g
                  key={pose.id}
                  ref={(node) => {
                    stopRefs.current[pose.id] = node;
                  }}
                  opacity={pose.opacity}
                  aria-hidden={pose.opacity < 0.05 ? "true" : undefined}
                >
                  {reduceMotion && (pose.id === "research" || pose.id === "prototype") && (
                    <circle
                      className="design-flight__return"
                      cx={pose.x}
                      cy={pose.y}
                      r="11"
                    />
                  )}
                  <circle
                    ref={(node) => {
                      dotRefs.current[pose.id] = node;
                    }}
                    className={`design-flight__dot${activeId === pose.id ? " is-active" : ""}`}
                    cx={pose.x}
                    cy={pose.y}
                    r={activeId === pose.id ? 7 : 5.5}
                  />
                  <text
                    ref={(node) => {
                      labelRefs.current[pose.id] = node;
                    }}
                    className={`design-flight__label${activeId === pose.id ? " is-active" : ""}`}
                    x={pose.labelX}
                    y={pose.labelY}
                    textAnchor={pose.anchor}
                  >
                    {pose.label}
                  </text>
                </g>
              ))}
              {!reduceMotion && (
                <circle
                  ref={flyRef}
                  className="design-flight__marker"
                  r="6.5"
                  aria-hidden="true"
                />
              )}
            </svg>
          </div>
        </div>
      </div>
      {TRIPS.map((trip, index) => (
        <ol className="sr-only" key={trip.join("-")}>
          {trip.map((id, step) => (
            <li key={`${index}-${id}-${step}`}>{stageById(id).label}</li>
          ))}
        </ol>
      ))}
    </figure>
  );
}
