/**
 * Woven-bar motif from the logo / business card: big, soft, rounded
 * horizontal and vertical bars with an over-under interlace.
 * Decorative only (aria-hidden). Position it with `className`.
 */

const TONES = {
  // on the dark #073F20 panels – bars a few shades lighter
  dark: { bg: "#073F20", v: "#0B4827", h: "#0D4D2A" },
  // on off-white / tint sections – barely-there green
  light: { bg: "#F6F9F5", v: "#EBF1EC", h: "#E7EEE9" },
} as const;

export function WovenPattern({
  tone = "dark",
  cols = 5,
  rows = 5,
  className = "",
}: {
  tone?: keyof typeof TONES;
  cols?: number;
  rows?: number;
  className?: string;
}) {
  const t = TONES[tone];
  const bar = 46; // bar thickness
  const pitch = 118; // distance between bars
  const pad = 40;
  const w = pad * 2 + (cols - 1) * pitch + bar;
  const h = pad * 2 + (rows - 1) * pitch + bar;
  const gap = 7; // interlace gap, drawn in the background colour

  // staggered bar ends, like the logo's weave
  const vStart = (i: number) => (i % 2 ? pad + 30 : pad - 30);
  const vEnd = (i: number) => (i % 2 ? h - pad + 10 : h - pad - 40);
  const hStart = (j: number) => (j % 2 ? pad - 25 : pad + 35);
  const hEnd = (j: number) => (j % 2 ? w - pad - 30 : w - pad + 15);

  const verticals = Array.from({ length: cols }, (_, i) => {
    const x = pad + i * pitch;
    return { x, y1: vStart(i), y2: vEnd(i) };
  });
  const horizontals = Array.from({ length: rows }, (_, j) => {
    const y = pad + j * pitch;
    return { y, x1: hStart(j), x2: hEnd(j) };
  });

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      {verticals.map((v, i) => (
        <rect key={`v${i}`} x={v.x} y={v.y1} width={bar} height={v.y2 - v.y1} rx={bar / 2} fill={t.v} />
      ))}
      {horizontals.map((hz, j) => (
        <rect
          key={`h${j}`}
          x={hz.x1}
          y={hz.y}
          width={hz.x2 - hz.x1}
          height={bar}
          rx={bar / 2}
          fill={t.h}
          stroke={t.bg}
          strokeWidth={gap}
          paintOrder="stroke"
        />
      ))}
      {/* vertical bar passes over the horizontal at alternate crossings */}
      {verticals.flatMap((v, i) =>
        horizontals
          .filter((hz, j) => (i + j) % 2 === 0 && v.x >= hz.x1 && v.x + bar <= hz.x2 && hz.y >= v.y1 && hz.y + bar <= v.y2)
          .map((hz, j) => (
            <g key={`o${i}-${j}`}>
              <rect x={v.x - gap / 2} y={hz.y - gap} width={bar + gap} height={bar + gap * 2} fill={t.bg} />
              <rect x={v.x} y={hz.y - gap} width={bar} height={bar + gap * 2} fill={t.v} />
            </g>
          )),
      )}
    </svg>
  );
}
