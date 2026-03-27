type FieldAccentProps = {
  seed: string;
  variant?: "table" | "comparison";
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

function buildArc(cx: number, cy: number, radius: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, radius, startAngle);
  const end = polarToCartesian(cx, cy, radius, endAngle);
  const largeArcFlag = endAngle - startAngle > Math.PI ? 1 : 0;

  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius.toFixed(2)} ${radius.toFixed(2)} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export function FieldAccent({
  seed,
  variant = "table",
  className
}: FieldAccentProps) {
  const random = createRandom(seed);
  const width = variant === "table" ? 220 : 260;
  const height = variant === "table" ? 120 : 140;
  const ringCount = variant === "table" ? 3 : 4;

  const rings = Array.from({ length: ringCount }, (_, index) => ({
    cx: 42 + random() * (width - 84),
    cy: 26 + random() * (height - 52),
    radius: 14 + index * 10 + random() * 8,
    angle: random() * Math.PI * 2
  }));

  const arcs = rings.flatMap((ring, ringIndex) =>
    Array.from({ length: 2 + ringIndex }, (_, arcIndex) => {
      const start = ring.angle + arcIndex * 0.9 + random() * 0.35;
      const span = 0.65 + random() * 1.15;

      return {
        d: buildArc(ring.cx, ring.cy, ring.radius, start, start + span),
        opacity: 0.12 + random() * 0.18
      };
    })
  );

  const links = Array.from({ length: variant === "table" ? 6 : 9 }, () => {
    const from = rings[Math.floor(random() * rings.length)];
    const to = rings[Math.floor(random() * rings.length)];
    const start = polarToCartesian(from.cx, from.cy, from.radius + 4, from.angle + random() * Math.PI * 2);
    const end = polarToCartesian(to.cx, to.cy, to.radius + 4, to.angle + random() * Math.PI * 2);
    const bendX = (start.x + end.x) / 2 + (random() - 0.5) * 18;
    const bendY = (start.y + end.y) / 2 + (random() - 0.5) * 18;

    return {
      d: `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} Q ${bendX.toFixed(2)} ${bendY.toFixed(2)} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`,
      opacity: 0.08 + random() * 0.12
    };
  });

  const ticks = rings.flatMap((ring) =>
    Array.from({ length: 10 }, (_, index) => {
      const angle = ring.angle + index * ((Math.PI * 2) / 10);
      const inner = polarToCartesian(ring.cx, ring.cy, ring.radius + 2, angle);
      const outer = polarToCartesian(ring.cx, ring.cy, ring.radius + 8, angle);

      return {
        x1: inner.x,
        y1: inner.y,
        x2: outer.x,
        y2: outer.y,
        opacity: 0.1 + random() * 0.12
      };
    })
  );

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <linearGradient id={`accent-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {links.map((link, index) => (
        <path
          key={`link-${index}`}
          d={link.d}
          fill="none"
          stroke={`url(#accent-${variant})`}
          strokeWidth="1"
          strokeLinecap="round"
          opacity={link.opacity}
        />
      ))}

      {arcs.map((arc, index) => (
        <path
          key={`arc-${index}`}
          d={arc.d}
          fill="none"
          stroke={`url(#accent-${variant})`}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity={arc.opacity}
        />
      ))}

      {ticks.map((tick, index) => (
        <line
          key={`tick-${index}`}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke="#0f172a"
          strokeOpacity={tick.opacity}
          strokeWidth="0.9"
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
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <circle
            cx={ring.cx}
            cy={ring.cy}
            r={ring.radius * 0.24}
            fill="#0ea5e9"
            fillOpacity="0.12"
          />
        </g>
      ))}
    </svg>
  );
}
