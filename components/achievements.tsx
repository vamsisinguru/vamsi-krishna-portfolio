"use client";

import { Component, useRef, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { motion, useInView } from "framer-motion";
import { CalendarDays, User } from "lucide-react";
import CricketCard from "./cricket-card";

// The 3D code is large, so it loads only when the trophy is near the screen.
const TrophyScene = dynamic(() => import("./trophy-scene"), { ssr: false });

// If a device can't draw 3D, the rest of the card still works.
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const journey = [
  { title: "Understanding the problem" },
  { title: "Exploring a technical solution" },
  { title: "Developing the project" },
  { title: "Refining the implementation" },
  { title: "Preparing for evaluation" },
  { title: "Reached Round 3", note: "Finalist recognition" }
];

function Badge() {
  return (
    <svg className="badge" viewBox="0 0 100 100" role="img" aria-label="Round 3 Finalist badge">
      <circle className="badge-back" cx="50" cy="50" r="47" />
      <g className="badge-ring">
        <path id="badge-circle" d="M50 12a38 38 0 1 1-0.1 0" />
        <text>
          <textPath href="#badge-circle" textLength="232">
            AI HEALTHCARE HACKATHON • FINALIST •
          </textPath>
        </text>
      </g>
      <circle className="badge-core" cx="50" cy="50" r="27" />
      <text className="badge-small" x="50" y="42">ROUND</text>
      <text className="badge-big" x="50" y="66">3</text>
    </svg>
  );
}

export default function Achievements({ still }: { still: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const near = useInView(stage, { margin: "200px" });

  return (
    <div className="awards">
      <article className="award">
        <div className="award-stage" ref={stage}>
          {near && (
            <SceneBoundary>
              <TrophyScene still={still} />
            </SceneBoundary>
          )}
          <Badge />
          <span className="award-hint" aria-hidden="true">DRAG TO SPIN</span>
        </div>

        <div className="award-body">
          <span className="award-event">AI Healthcare Hackathon · September 2026</span>
          <h3>Round 3 Finalist</h3>
          <div className="award-chips">
            <span><User size={13} /> Individual Participant</span>
            <span><CalendarDays size={13} /> About 1 month</span>
          </div>
          <p>
            I progressed through the competition and reached Round 3, earning Finalist recognition as an individual participant.
          </p>
        </div>
      </article>

      <div>
        <h4 className="journey-title">My hackathon journey</h4>
        <p className="journey-intro">About one month on a healthcare-focused technology project.</p>
        <motion.ol
          className="journey"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.18 }}
        >
          {journey.map(step => (
            <motion.li data-reveal key={step.title} variants={{ hidden: { opacity: 0, x: 36 }, show: { opacity: 1, x: 0 } }}>
              <strong>{step.title}</strong>
              {step.note && <span>{step.note}</span>}
            </motion.li>
          ))}
        </motion.ol>
      </div>

      <div className="awards-wide">
        <h4 className="journey-title">Leadership</h4>
        <CricketCard />
      </div>
    </div>
  );
}
