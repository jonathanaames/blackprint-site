// Openings are gaps in the walls. Straight lines only, no door swings.
const walls: Array<[number, number, number, number]> = [
  [110, 80, 460, 80],
  [460, 80, 460, 156],
  [460, 196, 460, 312],
  [110, 312, 188, 312],
  [228, 312, 460, 312],
  [110, 80, 110, 148],
  [110, 188, 110, 312],
  [250, 80, 250, 128],
  [250, 164, 250, 188],
  [110, 188, 176, 188],
  [216, 188, 460, 188],
  [200, 188, 200, 242],
  [200, 278, 200, 312],
  [330, 188, 330, 246],
  [330, 282, 330, 312],
];

const kitchenWalls: Array<[number, number, number, number]> = [
  [250, 80, 460, 80],
  [460, 80, 460, 156],
  [250, 164, 250, 188],
  [216, 188, 460, 188],
];

const label = { fontSize: 15, letterSpacing: "0.06em" };

export function Blueprint() {
  const verticals = [];
  for (let x = 0; x <= 500; x += 20) verticals.push(x);
  const horizontals = [];
  for (let y = 0; y <= 460; y += 20) horizontals.push(y);

  return (
    <svg
      viewBox="0 0 500 460"
      role="img"
      aria-labelledby="plan-title"
      className="h-auto w-full"
    >
      <title id="plan-title">
        Floor plan with Living, Kitchen, Bedroom, Primary Bath, Mechanical
        Room, and Yard
      </title>
      <g stroke="#141414" strokeWidth="1" aria-hidden="true">
        {verticals.map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="460" />
        ))}
        {horizontals.map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="500" y2={y} />
        ))}
      </g>

      <rect x="250" y="80" width="210" height="108" fill="rgba(255,255,255,0.07)" />

      <g fill="none" stroke="#8a8a8a" strokeWidth="0.8" aria-hidden="true">
        <rect x="300" y="118" width="72" height="24" />
        <rect x="214" y="214" width="46" height="24" />
      </g>

      <g stroke="#c8c8c8" strokeWidth="1.15" fill="none">
        {walls.map(([x1, y1, x2, y2]) => (
          <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>
      <g stroke="#ffffff" strokeWidth="1.45" fill="none">
        {kitchenWalls.map(([x1, y1, x2, y2]) => (
          <line key={`k-${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />
        ))}
      </g>

      <g stroke="#6a6a6a" strokeWidth="1" fill="none">
        <line x1="36" y1="124" x2="36" y2="248" />
        <line x1="36" y1="248" x2="110" y2="248" />
      </g>

      <g stroke="#e8e8e8" strokeWidth="1">
        <line x1="52" y1="176" x2="52" y2="58" />
        <line x1="180" y1="134" x2="180" y2="58" />
        <line x1="355" y1="134" x2="355" y2="58" />
        <line x1="155" y1="250" x2="155" y2="352" />
        <line x1="265" y1="250" x2="265" y2="352" />
        <line x1="395" y1="250" x2="395" y2="352" />
      </g>

      <g fill="#ffffff">
        <circle cx="52" cy="176" r="2.3" />
        <circle cx="180" cy="134" r="2.3" />
        <circle cx="355" cy="134" r="2.3" />
        <circle cx="155" cy="250" r="2.3" />
        <circle cx="265" cy="250" r="2.3" />
        <circle cx="395" cy="250" r="2.3" />
      </g>

      <g fill="#d8d8d8" className="font-sans" style={label}>
        <text x="52" y="44" textAnchor="middle">
          YARD
        </text>
        <text x="180" y="44" textAnchor="middle">
          LIVING
        </text>
        <text x="355" y="44" textAnchor="middle" fill="#ffffff">
          KITCHEN
        </text>
        <text x="155" y="376" textAnchor="middle">
          BEDROOM
        </text>
        <text x="265" y="376" textAnchor="middle">
          PRIMARY
        </text>
        <text x="265" y="394" textAnchor="middle">
          BATH
        </text>
        <text x="395" y="376" textAnchor="middle">
          MECHANICAL
        </text>
        <text x="395" y="394" textAnchor="middle">
          ROOM
        </text>
      </g>
    </svg>
  );
}
