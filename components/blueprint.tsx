const labelStyle = {
  fontSize: 11,
  letterSpacing: "0.16em",
  fontWeight: 300,
} as const;

const countStyle = {
  fontSize: 8,
  letterSpacing: "0.06em",
  fontWeight: 300,
} as const;

export function Blueprint() {
  const verticals = [];
  for (let x = 0; x <= 560; x += 16) verticals.push(x);
  const horizontals = [];
  for (let y = 0; y <= 500; y += 16) horizontals.push(y);

  return (
    <svg
      viewBox="0 0 560 500"
      role="img"
      aria-labelledby="plan-title"
      className="h-auto w-full"
    >
      <title id="plan-title">
        Floor plan for 4631 Paradise. Kitchen is marked. Rooms: Living,
        Kitchen, Bedroom, Primary Bath, Mechanical Room. Space: Yard.
      </title>

      <defs>
        <pattern
          id="room-hatch"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="6" stroke="#2a2a2a" strokeWidth="0.7" />
        </pattern>
        <clipPath id="clip-living">
          <rect x="126" y="76" width="166" height="112" />
        </clipPath>
        <clipPath id="clip-kitchen">
          <rect x="292" y="76" width="178" height="112" />
        </clipPath>
        <clipPath id="clip-bed">
          <rect x="126" y="188" width="110" height="126" />
        </clipPath>
        <clipPath id="clip-bath">
          <rect x="236" y="188" width="116" height="126" />
        </clipPath>
        <clipPath id="clip-mech">
          <rect x="352" y="188" width="118" height="126" />
        </clipPath>
      </defs>

      <g stroke="#ffffff" strokeOpacity="0.035" strokeWidth="0.6" aria-hidden="true">
        {verticals.map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="500" />
        ))}
        {horizontals.map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="560" y2={y} />
        ))}
      </g>

      <g fill="url(#room-hatch)" aria-hidden="true">
        <rect x="126" y="76" width="166" height="112" clipPath="url(#clip-living)" />
        <rect x="126" y="188" width="110" height="126" clipPath="url(#clip-bed)" />
        <rect x="236" y="188" width="116" height="126" clipPath="url(#clip-bath)" />
        <rect x="352" y="188" width="118" height="126" clipPath="url(#clip-mech)" />
      </g>

      <rect x="292" y="76" width="178" height="112" fill="rgba(255,255,255,0.07)" />
      <rect
        x="292"
        y="76"
        width="178"
        height="112"
        fill="#E8A317"
        fillOpacity="0.28"
        className="plan-amber"
      />

      <g fill="none" stroke="#8d8d8d" strokeWidth="0.65" aria-hidden="true">
        <line x1="306" y1="90" x2="456" y2="90" />
        <line x1="306" y1="98" x2="456" y2="98" />
        <line x1="456" y1="98" x2="456" y2="174" />
        <rect x="348" y="122" width="64" height="26" />
        <rect x="146" y="214" width="30" height="56" />
        <rect x="252" y="206" width="68" height="30" />
        <rect x="252" y="274" width="48" height="14" />
      </g>

      <g fill="none" stroke="#9a9a9a" strokeWidth="0.5">
        <line x1="292" y1="76" x2="292" y2="112" />
        <line x1="292" y1="140" x2="292" y2="188" />
        <line x1="126" y1="188" x2="158" y2="188" />
        <line x1="186" y1="188" x2="470" y2="188" />
        <line x1="236" y1="188" x2="236" y2="228" />
        <line x1="236" y1="256" x2="236" y2="314" />
        <line x1="352" y1="188" x2="352" y2="228" />
        <line x1="352" y1="256" x2="352" y2="314" />
      </g>

      <g fill="none" stroke="#d4d4d4" strokeWidth="0.65">
        <line x1="120" y1="70" x2="476" y2="70" />
        <line x1="476" y1="70" x2="476" y2="320" />
        <line x1="120" y1="320" x2="476" y2="320" />
        <line x1="120" y1="70" x2="120" y2="108" />
        <line x1="120" y1="136" x2="120" y2="320" />
        <line x1="126" y1="76" x2="470" y2="76" />
        <line x1="470" y1="76" x2="470" y2="314" />
        <line x1="126" y1="314" x2="470" y2="314" />
        <line x1="126" y1="76" x2="126" y2="108" />
        <line x1="126" y1="136" x2="126" y2="314" />
        <line x1="120" y1="108" x2="126" y2="108" />
        <line x1="120" y1="136" x2="126" y2="136" />
      </g>

      <g fill="none" stroke="#E8A317" strokeWidth="1">
        <line x1="292" y1="76" x2="470" y2="76" />
        <line x1="470" y1="76" x2="470" y2="188" />
        <line x1="292" y1="188" x2="470" y2="188" />
        <line x1="292" y1="76" x2="292" y2="112" />
        <line x1="292" y1="140" x2="292" y2="188" />
      </g>

      <g fill="none" stroke="#6a6a6a" strokeWidth="0.75">
        <line x1="34" y1="118" x2="34" y2="262" />
        <line x1="34" y1="118" x2="120" y2="118" />
        <line x1="34" y1="262" x2="120" y2="262" />
      </g>

      <g stroke="#e8e8e8" strokeWidth="0.65" fill="none">
        <line x1="77" y1="190" x2="77" y2="44" />
        <line x1="209" y1="132" x2="209" y2="44" />
        <line x1="381" y1="132" x2="381" y2="44" />
        <line x1="181" y1="251" x2="181" y2="356" />
        <line x1="294" y1="251" x2="294" y2="356" />
        <line x1="411" y1="251" x2="411" y2="356" />
      </g>

      <g fill="#ffffff">
        <rect x="75.8" y="188.8" width="2.4" height="2.4" />
        <rect x="207.8" y="130.8" width="2.4" height="2.4" />
        <rect x="379.8" y="130.8" width="2.4" height="2.4" />
        <rect x="179.8" y="249.8" width="2.4" height="2.4" />
        <rect x="292.8" y="249.8" width="2.4" height="2.4" />
        <rect x="409.8" y="249.8" width="2.4" height="2.4" />
      </g>

      <g className="font-sans" fill="#d8d8d8" style={labelStyle}>
        <text x="77" y="36" textAnchor="middle">
          YARD
          <tspan dx="7" fill="#8a8a8a" style={countStyle}>
            4
          </tspan>
        </text>
        <text x="209" y="36" textAnchor="middle">
          LIVING
          <tspan dx="7" fill="#8a8a8a" style={countStyle}>
            11
          </tspan>
        </text>
        <text x="381" y="36" textAnchor="middle" fill="#E8A317">
          KITCHEN
          <tspan dx="7" fill="#E8A317" style={countStyle}>
            18
          </tspan>
        </text>
        <text x="181" y="380" textAnchor="middle">
          BEDROOM
          <tspan dx="7" fill="#8a8a8a" style={countStyle}>
            8
          </tspan>
        </text>
        <text x="294" y="374" textAnchor="middle">
          PRIMARY
          <tspan dx="7" fill="#8a8a8a" style={countStyle}>
            9
          </tspan>
        </text>
        <text x="294" y="390" textAnchor="middle">
          BATH
        </text>
        <text x="411" y="374" textAnchor="middle">
          MECHANICAL
          <tspan dx="7" fill="#8a8a8a" style={countStyle}>
            6
          </tspan>
        </text>
        <text x="411" y="390" textAnchor="middle">
          ROOM
        </text>
      </g>

      <g fill="none" stroke="#3a3a3a" strokeWidth="0.6">
        <line x1="368" y1="448" x2="540" y2="448" />
        <line x1="540" y1="448" x2="540" y2="482" />
        <line x1="540" y1="482" x2="368" y2="482" />
        <line x1="368" y1="482" x2="368" y2="448" />
      </g>
      <text
        x="390"
        y="470"
        fill="#a3a3a3"
        className="font-sans"
        style={{ fontSize: 9, letterSpacing: "0.2em", fontWeight: 300 }}
      >
        4631 Paradise
      </text>
    </svg>
  );
}
