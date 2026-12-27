// The Go Cricket leadership card, with a ball-prediction animation.

import { Check } from "lucide-react";

const features = [
  "Live scores",
  "AI-based ball prediction",
  "Player search & comparison",
  "Cricket news",
  "Venue information"
];

const contributions = [
  "Led a team of 4 members during the development of Go Cricket.",
  "Coordinated project development and team contributions.",
  "Worked on a real-time cricket analytics platform.",
  "Helped coordinate the project from implementation to final presentation."
];

function BallPrediction() {
  return (
    <svg className="cricket-demo" viewBox="0 0 360 150" role="img" aria-label="A cricket ball is bowled and its path to the stumps is predicted">
      {/* pitch and creases */}
      <path className="pitch" d="M22 118H338L322 134H38Z" />
      <path className="crease" d="M74 118L66 134M286 118L294 134" />

      {/* stumps at both ends */}
      <path className="stumps" d="M38 118V82M46 118V82M54 118V82M36 82H56" />
      <path className="stumps" d="M306 118V70M314 118V70M322 118V70" />
      <path className="bails" d="M304 68H324" />

      {/* the delivery, then the predicted path after the bounce */}
      <path className="delivery" d="M56 56Q140 50 214 122" pathLength="100" />
      <path className="predicted" d="M214 122Q258 80 310 84" />
      <circle className="bounce" cx="214" cy="122" r="9" />
      <circle className="target" cx="314" cy="84" r="10" />

      <circle className="ball" r="6" />

      <text className="cricket-label" x="180" y="22">AI BALL PREDICTION</text>
    </svg>
  );
}

export default function CricketCard() {
  return (
    <article className="lead-card">
      <BallPrediction />

      <div className="lead-body">
        <span className="award-event">Team Lead · Real-time cricket analytics</span>
        <h3>Go Cricket</h3>

        <div className="highlights">
          <div><strong>4</strong><span>member team</span></div>
          <div><strong>Lead</strong><span>my role</span></div>
          <div><strong>Real-time</strong><span>analytics platform</span></div>
        </div>

        <h4 className="journey-title">Features I contributed to</h4>
        <div className="pills">
          {features.map(feature => (
            <span key={feature}>{feature}</span>
          ))}
        </div>

        <h4 className="journey-title">As team lead</h4>
        <ul className="built">
          {contributions.map(line => (
            <li key={line}>
              <Check size={14} aria-hidden="true" />
              {line}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
