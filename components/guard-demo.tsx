// CeremonyGuard animation: records stream into a security gate inside a
// protective ring. Duplicates are blocked; verified records pass in green.

const CX = 180;
const CY = 108;

// A point on the flattened circle. 90 degrees is the front of the ring.
function point(angle: number, rx: number, ry: number, drop = 0) {
  const a = (angle * Math.PI) / 180;
  return `${(CX + rx * Math.cos(a)).toFixed(1)} ${(CY + ry * Math.sin(a) + drop).toFixed(1)}`;
}

function arc(from: number, to: number, rx: number, ry: number, drop = 0) {
  const points = [];
  for (let a = from; a <= to; a += 4) points.push(point(a, rx, ry, drop));
  return `M${points.join("L")}`;
}

// The ring is open at the front, between 68 and 108 degrees.
const FROM = 108;
const TO = 428;
const WALL = 17;

const band =
  `${arc(FROM, TO, 160, 72)}L${arc(FROM, TO, 160, 72, WALL).slice(1).split("L").reverse().join("L")}Z`;

const ticks = Array.from({ length: 21 }, (_, i) => FROM + i * 16);

// Rows of 0s and 1s for the screen. The same every time the page loads.
const bits = Array.from({ length: 9 }, (_, row) =>
  Array.from({ length: 23 }, (_, i) => ((i * 7 + row * 5 + ((i * row) % 3)) % 5 < 2 ? "1" : "0")).join("")
);

// Every third record is a duplicate. `rest` is where it sits if motion is off.
const records = [
  { duplicate: false, rest: -20 },
  { duplicate: false, rest: -62 },
  { duplicate: true, rest: -104 },
  { duplicate: false, rest: 178 },
  { duplicate: false, rest: 140 },
  { duplicate: true, rest: 112 }
];

export default function GuardDemo() {
  return (
    <svg className="guard-demo" viewBox="0 0 360 214">
      {/* circuit board floor */}
      <g className="guard-circuit">
        <path d="M0 40H52L70 58H112M360 36H300L284 52H246M0 182H64L88 158H128M360 176H318L292 150H262M96 214V190L116 170M252 214V194L232 174M30 0V22L48 40M322 0V18L304 36M140 0V14L156 30H204L220 14V0M0 110H14L28 96M360 108H346L332 122" />
        {[
          [52, 40], [112, 58], [300, 36], [246, 52], [64, 182], [128, 158], [318, 176],
          [262, 150], [116, 170], [232, 174], [48, 40], [304, 36], [28, 96], [332, 122]
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 2} y={y - 2} width="4" height="4" />
        ))}
      </g>

      {/* protective ring */}
      <g className="guard-ring">
        <path className="guard-wall" d={band} />
        <path d={arc(FROM, TO, 160, 72)} />
        <path d={arc(FROM, TO, 143, 62)} />
        <path d={arc(FROM, TO, 160, 72, WALL)} />
        {ticks.map(a => (
          <path key={a} d={`M${point(a, 143, 62)}L${point(a, 160, 72)}L${point(a, 160, 72, WALL)}`} />
        ))}
        <path className="guard-scan" d={arc(FROM, TO, 151.5, 67)} pathLength={100} />
      </g>

      {/* Everything on the slanted screen shares one tilted coordinate system,
          so moving a record sideways sends it diagonally through the gate. */}
      <g transform="translate(112 154) skewY(-18)">
        <rect className="guard-panel guard-panel-red" x="0" y="-66" width="77" height="68" />
        <rect className="guard-panel guard-panel-green" x="77" y="-66" width="77" height="68" />
        {bits.map((row, i) => (
          <g key={row + i} className="guard-bits">
            <text className="bits-red" x="3" y={-58 + i * 7}>{row}</text>
            <text className="bits-green" x="80" y={-58 + i * 7}>{row}</text>
          </g>
        ))}
        <path className="guard-edge" d="M0 -66H154V2H0Z" />

        <path className="guard-lane guard-lane-red" d="M-112 -30H60" />
        <path className="guard-lane guard-lane-green" d="M96 -30H206" />

        {records.map((record, i) => (
          <g
            key={i}
            className={record.duplicate ? "record record-duplicate" : "record"}
            style={{
              animationDelay: `-${i}s`,
              transform: `translateX(${record.rest}px)`,
              color: record.rest > 90 ? "#3dffa0" : "#ff4d5e"
            }}
          >
            <rect x="-8" y="-36" width="16" height="12" rx="2" />
            <path d="M-4 -32H4M-4 -28H2" />
          </g>
        ))}

        <g className="gate-cross">
          <rect x="54" y="-41" width="22" height="22" rx="3" />
          <path d="M60 -35L70 -25M70 -35L60 -25" />
        </g>
        <g className="gate-check">
          <circle cx="92" cy="-30" r="12" />
          <path d="M86 -30L90 -26L98 -35" />
        </g>
      </g>

      <g className="guard-status" textAnchor="middle">
        <text className="guard-checking" x="180" y="209">CHECKING RECORDS</text>
        <text className="guard-blocked" x="180" y="209">DUPLICATE BLOCKED</text>
      </g>
    </svg>
  );
}
