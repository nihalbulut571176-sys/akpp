type AuthorityFieldArtProps = {
  seed: string;
  title: string;
  className?: string;
};

function hashSeed(input: string) {
  let hash = 2166136261;

  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function createRandom(seed: string) {
  let state = hashSeed(seed) || 1;

  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function polarToCartesian(cx: number, cy: number, radius: number, angle: number) {
  return {
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle)
  };
}

function buildArcPath(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, radius, startAngle);
  const end = polarToCartesian(cx, cy, radius, endAngle);
  const largeArcFlag = endAngle - startAngle > Math.PI ? 1 : 0;

  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius.toFixed(2)} ${radius.toFixed(2)} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export function AuthorityFieldArt({
  seed,
  title,
  className
}: AuthorityFieldArtProps) {
  const random = createRandom(seed);
  const width = 640;
  const height = 560;

  const rings = Array.from({ length: 4 }, (_, index) => ({
    cx: 160 + random() * 320,
    cy: 120 + random() * 300,
    radius: 56 + index * 36 + random() * 22,
    strokeWidth: 0.9 + random() * 2.2,
    rotation: random() * Math.PI * 2
  }));

  const arcs = rings.flatMap((ring, ringIndex) =>
    Array.from({ length: 3 + ringIndex }, (_, arcIndex) => {
      const start = ring.rotation + arcIndex * 0.72 + random() * 0.4;
      const span = 0.9 + random() * 1.5;

      return {
        path: buildArcPath(ring.cx, ring.cy, ring.radius, start, start + span),
        opacity: 0.18 + random() * 0.24,
        strokeWidth: ring.strokeWidth
      };
    })
  );

  const connectors = Array.from({ length: 14 }, () => {
    const from = rings[Math.floor(random() * rings.length)];
    const to = rings[Math.floor(random() * rings.length)];
    const start = polarToCartesian(
      from.cx,
      from.cy,
      from.radius + 12 + random() * 10,
      from.rotation + random() * Math.PI * 2
    );
    const end = polarToCartesian(
      to.cx,
      to.cy,
      to.radius + 12 + random() * 10,
      to.rotation + random() * Math.PI * 2
    );
    const bendX = (start.x + end.x) / 2 + (random() - 0.5) * 48;
    const bendY = (start.y + end.y) / 2 + (random() - 0.5) * 48;

    return {
      d: `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} Q ${bendX.toFixed(2)} ${bendY.toFixed(2)} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`,
      opacity: 0.12 + random() * 0.14
    };
  });

  const teeth = rings.flatMap((ring) =>
    Array.from({ length: 18 }, (_, toothIndex) => {
      const angle = ring.rotation + toothIndex * ((Math.PI * 2) / 18);
      const inner = polarToCartesian(ring.cx, ring.cy, ring.radius + 8, angle);
      const outer = polarToCartesian(ring.cx, ring.cy, ring.radius + 18 + random() * 4, angle);

      return {
        x1: inner.x,
        y1: inner.y,
        x2: outer.x,
        y2: outer.y,
        opacity: 0.16 + random() * 0.18
      };
    })
  );

  const markers = Array.from({ length: 22 }, () => ({
    cx: 40 + random() * 560,
    cy: 40 + random() * 460,
    radius: 1.5 + random() * 3.5,
    opacity: 0.25 + random() * 0.35
  }));

  return (
    <div className={className} aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full" role="presentation">
        <defs>
          <linearGradient id="fieldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="52%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#c2410c" />
          </linearGradient>
          <radialGradient id="fieldGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="rgba(14,165,233,0.24)" />
            <stop offset="100%" stopColor="rgba(14,165,233,0)" />
          </radialGradient>
        </defs>

        <rect width={width} height={height} rx="42" fill="url(#fieldGlow)" opacity="0.95" />

        {connectors.map((connector, index) => (
          <path
            key={`connector-${index}`}
            d={connector.d}
            fill="none"
            stroke="url(#fieldStroke)"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity={connector.opacity}
          />
        ))}

        {arcs.map((arc, index) => (
          <path
            key={`arc-${index}`}
            d={arc.path}
            fill="none"
            stroke="url(#fieldStroke)"
            strokeWidth={arc.strokeWidth}
            strokeLinecap="round"
            opacity={arc.opacity}
          />
        ))}

        {teeth.map((tooth, index) => (
          <line
            key={`tooth-${index}`}
            x1={tooth.x1}
            y1={tooth.y1}
            x2={tooth.x2}
            y2={tooth.y2}
            stroke="#0f172a"
            strokeOpacity={tooth.opacity}
            strokeWidth="1"
            strokeLinecap="round"
          />
        ))}

        {rings.map((ring, index) => (
          <g key={`ring-${index}`}>
            <circle
              cx={ring.cx}
              cy={ring.cy}
              r={ring.radius}
              fill="none"
              stroke="#0f172a"
              strokeOpacity="0.18"
              strokeWidth="1.2"
            />
            <circle
              cx={ring.cx}
              cy={ring.cy}
              r={ring.radius * 0.28}
              fill="#f8fafc"
              fillOpacity="0.9"
              stroke="#0f172a"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          </g>
        ))}

        {markers.map((marker, index) => (
          <circle
            key={`marker-${index}`}
            cx={marker.cx}
            cy={marker.cy}
            r={marker.radius}
            fill="#0369a1"
            fillOpacity={marker.opacity}
          />
        ))}

        <g opacity="0.22">
          <text x="36" y="520" fontSize="14" letterSpacing="0.28em" fill="#0f172a">
            {title.toUpperCase()}
          </text>
        </g>
      </svg>
    </div>
  );
}
