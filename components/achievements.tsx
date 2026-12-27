import dynamic from "next/dynamic";
import { CalendarDays, User } from "lucide-react";
import CricketCard from "./cricket-card";

// Loads only when the Achievements section is opened.
const TrophyScene = dynamic(() => import("./trophy-scene"), { ssr: false });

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

export default function Achievements({ open, still }: { open: boolean; still: boolean }) {
  return (
    <div className="stack">
      <article className="award">
        <div className="award-stage">
          {open && <TrophyScene still={still} />}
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

      <h4 className="journey-title">My hackathon journey</h4>
      <p className="journey-intro">About one month on a healthcare-focused technology project.</p>
      <ol className="journey">
        {journey.map((step, i) => (
          <li key={step.title} style={{ animationDelay: `${i * 160}ms` }}>
            <strong>{step.title}</strong>
            {step.note && <span>{step.note}</span>}
          </li>
        ))}
      </ol>

      <h4 className="journey-title">Leadership</h4>
      <CricketCard />
    </div>
  );
}
