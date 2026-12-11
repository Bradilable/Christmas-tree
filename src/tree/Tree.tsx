// Bottom-to-top attachment points in the illustration's 420 × 470 viewBox.
export const hooks = [
  [119, 365],
  [285, 337],
  [154, 292],
  [250, 240],
  [190, 179],
];
const tones = ["#215d46", "#2e7155", "#478465", "#5b9674"];
const flakes = Array.from({ length: 95 }, (_, i) => ({
  x: (i * 113 + 17) % 420,
  y: (i * i * 13 + i * 59) % 430,
  r: i % 4 === 0 ? 1.5 : 0.75,
}));

function Pine() {
  return (
    <g>
      <path d="M203 115L216 115 220 420 199 420Z" fill="#745842" />
      {Array.from({ length: 24 }, (_, row) => {
        const y = 365 - row * 12;
        const width = 143 - row * 5.6;
        return (
          <g key={row}>
            {[-1, 1].map((side) => (
              <g key={side} transform={`translate(210 ${y}) scale(${side} 1)`}>
                <path
                  d={`M-4 -12 Q${width * 0.55} 15 ${width} 1 Q${width * 0.65} 39 -4 21Z`}
                  fill={tones[row % 2]}
                />
                {Array.from({ length: 18 }, (_, i) => {
                  const x = (i * width) / 18;
                  const base = 8 * Math.sin((i * Math.PI) / 18);
                  const length = (width * 0.18 + 4) * (1 - i / 25);
                  return (
                    <path
                      key={i}
                      d={`M${x} ${base} q${length * 0.5} 1 ${length} -10 M${x} ${base + 3} q${length * 0.6} 12 ${length * 1.2} 9`}
                      fill="none"
                      stroke={tones[(i + row) % 4]}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>
            ))}
          </g>
        );
      })}
    </g>
  );
}

const bulbs = ["#ff927c", "#ffc765", "#9ee8ff", "#ffa6d4", "#a0efc8"];
// Each strand is a quadratic curve. Sample that same curve to position its bulbs.
function FairyLights() {
  const strands = [
    { y: 147, width: 30, drop: 18, count: 4 },
    { y: 203, width: 57, drop: 30, count: 7 },
    { y: 262, width: 86, drop: 38, count: 11 },
    { y: 325, width: 119, drop: 48, count: 15 },
  ];
  return <g aria-hidden="true" pointerEvents="none">
    {strands.map(({ y, width, drop, count }, row) => (
      <g key={y} transform={`translate(210 ${y}) rotate(-7)`}>
        <path d={`M ${-width} 0 Q 0 ${drop} ${width} 0`}
          fill="none" stroke="#a89c65" strokeWidth="1.4" />
        {Array.from({ length: count }, (_, i) => {
          const t = (i + 0.5) / count;
          const color = bulbs[(i + row) % bulbs.length];
          return <g key={i} transform={`translate(${(2*t-1)*width} ${2*t*(1-t)*drop})`}>
            <circle cy="2" r="5.5" fill={color} opacity=".18" />
            <ellipse cy="2" rx="2.1" ry="3" fill={color} />
            <circle cy="1.5" r=".8" fill="#fff5de" />
          </g>;
        })}
      </g>
    ))}
  </g>;
}

export function Tree({ count }: { count: number }) {
  const lit = count === hooks.length;
  return (
    <svg
      viewBox="0 0 420 470"
      role="img"
      aria-label={`挂着 ${count} 个礼物的圣诞树`}
    >
      <defs>
        <radialGradient id="sky">
          <stop stopColor="#24564a" />
          <stop offset="1" stopColor="#092d26" />
        </radialGradient>
      </defs>
      <ellipse cx="210" cy="245" rx="202" ry="216" fill="url(#sky)" />
      {flakes.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#eadbb6"
          opacity=".65"
        />
      ))}
      <ellipse cx="210" cy="423" rx="115" ry="7" fill="#051e19" opacity=".6" />
      <Pine />
      <FairyLights />
      <path
        d="M210 52l6 15 17 1-13 11 4 17-14-9-14 9 4-17-13-11 17-1Z"
        className={lit ? "star lit" : "star"}
      />
      {hooks.map(([x, y], i) => (
        <g transform={`translate(${x} ${y})`} key={i}>
          {i < count ? (
            <g className="parcel">
              <path d="M0 -18v15" stroke="#d6b77c" />
              <rect
                x="-13"
                y="-5"
                width="26"
                height="23"
                rx="2"
                fill={i % 2 ? "#c9a661" : "#af453c"}
              />
              <path
                d="M0 -5v23 M-13 1h26 M0 -5q-15 -15 -13 -5q2 5 13 5q14 -16 12 -6q-1 5 -12 6"
                fill="none"
                stroke="#ffe0a2"
                strokeWidth="3"
              />
            </g>
          ) : (
            <g opacity={i === count ? 1 : 0.45}>
              <circle
                r="11"
                fill="#133e32"
                stroke="#d4bf86"
                strokeDasharray="2 3"
              />
              <path d="M-4 0h8 M0 -4v8" stroke="#e3cc90" />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}
