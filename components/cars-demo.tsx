// Jay Cars animation: the rental fleet takes turns driving along a night road.
// Vehicle names and services match jay-cars.vercel.app.

const fleet = [
  {
    name: "MARUTI DZIRE",
    detail: "SEDAN · AIRPORT PICKUP",
    color: "#ff5d6c",
    body: "M122 158V146Q124 140 140 138L158 123Q162 121 170 121H198Q206 121 212 126L224 138L238 141Q243 143 243 150V158Z",
    windows: "M147 138L161 126H178V138ZM183 126H198Q204 126 214 138H183Z",
    wheels: [145, 220],
    front: 243
  },
  {
    name: "MARUTI ERTIGA",
    detail: "7 SEATER · FAMILY TRIPS",
    color: "#f2f7fa",
    body: "M120 158V136L129 118Q132 114 140 114H198Q206 114 212 120L225 136L240 141Q245 143 245 150V158Z",
    windows: "M129 135L136 120H153V135ZM158 120H178V135H158ZM183 120H198Q204 120 217 135H183Z",
    wheels: [144, 222],
    front: 245
  },
  {
    name: "INNOVA CRYSTA",
    detail: "LUXURY SUV · OUTSTATION",
    color: "#c3ccd4",
    body: "M114 158V128Q116 111 128 110H196Q206 110 213 116L230 134L245 139Q251 142 251 150V158Z",
    windows: "M121 133L124 118Q126 116 131 116H150V133ZM155 116H177V133H155ZM182 116H196Q204 116 222 133H182Z",
    wheels: [140, 226],
    front: 251
  },
  {
    name: "TEMPO TRAVELLER",
    detail: "12+ SEATER · GROUP TOURS",
    color: "#5ef2ee",
    body: "M110 158V108Q110 101 118 101H212Q222 101 228 110L245 136Q250 141 250 149V158Z",
    windows: "M117 108H133V130H117ZM138 108H154V130H138ZM159 108H175V130H159ZM180 108H196V130H180ZM201 108H214Q218 108 222 113L233 130H201Z",
    wheels: [136, 222],
    front: 250
  }
];

const stars = [
  [18, 22], [52, 58], [96, 18], [128, 46], [172, 26], [214, 54],
  [246, 16], [276, 40], [310, 62], [338, 24], [70, 36], [196, 14]
];

// One screen-width of scenery. It is drawn twice so it can scroll forever.
function Scenery({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {/* city blocks */}
      <path className="city" d="M8 150V112H30V150M34 150V96H56V150M60 150V120H78V150M236 150V104H258V150M262 150V122H286V150" />
      <path className="city-lights" d="M14 118H18M22 126H26M40 104H44M48 114H52M40 126H44M242 112H246M250 122H254M268 130H272" />
      {/* temple tower: temple trips */}
      <path className="city" d="M102 150V126H108L112 108H118L121 94H129L132 108H138L142 126H148V150Z" />
      <path className="city-lights" d="M125 94V86M121 150V138H129V150" />
      {/* airport control tower */}
      <path className="city" d="M326 150L330 106H338L342 150M322 106L318 94H350L346 106Z" />
      <path className="city-lights" d="M323 99H345" />
    </g>
  );
}

export default function CarsDemo() {
  return (
    <svg className="cars-demo" viewBox="0 0 360 206">
      <defs>
        <linearGradient id="beam" x1="0" x2="1">
          <stop offset="0" stopColor="#e6ffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#e6ffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g className="stars">
        {stars.map(([x, y], i) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1" style={{ animationDelay: `-${i * 0.37}s` }} />
        ))}
      </g>
      <circle className="moon" cx="322" cy="30" r="11" />
      <path className="hills" d="M0 150V126Q45 92 92 128Q140 96 196 130Q252 84 306 126Q336 108 360 122V150Z" />

      <g className="scenery">
        <Scenery x={0} />
        <Scenery x={360} />
      </g>

      {/* plane passing over: airport pickups */}
      <g className="plane">
        <path d="M0 0H18Q23 0 23 2.5Q23 5 18 5H0L-3 -3H1L5 0M9 0L4 -7H8L15 0M9 5L5 10H9L15 5" />
      </g>

      {/* road */}
      <path className="tarmac" d="M0 150H360V206H0Z" />
      <path className="kerb" d="M0 150H360" />
      <path className="lane" d="M0 188H360" />
      <g className="lamps">
        {[0, 120, 240, 360].map(x => (
          <path key={x} d={`M${x + 30} 150V112Q${x + 30} 106 ${x + 40} 106`} />
        ))}
        {[0, 120, 240, 360].map(x => (
          <circle key={x} cx={x + 41} cy={108} r="2.6" />
        ))}
      </g>

      {fleet.map((car, i) => (
        <g key={car.name} className={i === 0 ? "fleet-first" : undefined}>
          <g className="vehicle" style={{ animationDelay: `-${((4 - i) % 4) * 4}s` }}>
            <path fill="url(#beam)" d={`M${car.front} 144L340 134V170L${car.front} 152Z`} />
            <g className="speed">
              <path d="M70 128H100M58 141H94M76 153H102" />
            </g>
            <g className="chassis">
              <path d={car.body} fill={car.color} />
              <path className="glass" d={car.windows} />
              <rect x={car.front - 7} y="143" width="6" height="5" rx="2" fill="#fff6c2" />
              <rect x={car.wheels[0] - 24} y="142" width="5" height="7" rx="1.5" fill="#ff2e45" />
            </g>
            {car.wheels.map(x => (
              <g key={x}>
                <circle className="tyre" cx={x} cy="159" r="11" />
                <circle className="hub" cx={x} cy="159" r="5" />
              </g>
            ))}
          </g>

          <g className="vehicle-card" style={{ animationDelay: `-${((4 - i) % 4) * 4}s` }}>
            <text className="vehicle-name" x="16" y="34">{car.name}</text>
            <text className="vehicle-detail" x="16" y="49">{car.detail}</text>
            {fleet.map((item, dot) => (
              <rect key={item.name} className={dot === i ? "dot dot-on" : "dot"} x={16 + dot * 14} y="58" width={dot === i ? 11 : 6} height="3" rx="1.5" />
            ))}
          </g>
        </g>
      ))}
    </svg>
  );
}
