import { motion } from "framer-motion";

const EASE = [0.19, 1, 0.22, 1];
const TRANSITION = { duration: 1.05, ease: EASE };

const l = (opacity, x = 0, y = 0) => ({ opacity, x, y });

// Only the line field from the ambient set remains. Every section has its own
// line-art composition (line circles, a straight grid, slanted stripes, nested
// diamonds, flowing waves). Each strand runs a snake dash along its path, and
// changing section morphs every strand point-by-point from the old composition
// into the new one with a staggered cascade.
const ENVIRONMENTS = {
  software: {
    home: l(0.88, -1, -1),
    about: l(0.84, 1, -1),
    services: l(0.86, 1, 1),
    works: l(0.84, -1, 1),
    contact: l(0.88, 0, 0),
  },
  creative: {
    home: l(0.86, -1, -1),
    about: l(0.84, 0, 0),
    services: l(0.85, 1, 1),
    works: l(0.84, -1, 1),
    contact: l(0.88, 0, 0),
  },
};

// 72 segments (73 points) per strand. Every design uses the exact same path
// command structure so CSS can interpolate `d` point-by-point.
const POINTS = 73;
const SEGMENTS = POINTS - 1;
const TAU = Math.PI * 2;

const circle = (cx, cy, r) =>
  Array.from({ length: POINTS }, (_, i) => {
    const a = (i / SEGMENTS) * TAU;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });

const line = (x1, y1, x2, y2) =>
  Array.from({ length: POINTS }, (_, i) => {
    const t = i / SEGMENTS;
    return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
  });

const diamond = (cx, cy, rx, ry) => {
  const v = [
    [cx + rx, cy],
    [cx, cy - ry],
    [cx - rx, cy],
    [cx, cy + ry],
    [cx + rx, cy],
  ];
  const per = SEGMENTS / 4;
  return Array.from({ length: POINTS }, (_, i) => {
    const s = i / per;
    const j = Math.min(Math.floor(s), 3);
    const f = s - j;
    const a = v[j];
    const b = v[j + 1];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  });
};

const wave = (baseY, amp, wavelength, phase) =>
  Array.from({ length: POINTS }, (_, i) => {
    const x = -140 + (i / SEGMENTS) * 1720;
    return [x, baseY + amp * Math.sin((x / wavelength) * TAU + phase)];
  });

const RADII = [76, 152, 228, 304, 380, 456, 532, 608, 684, 760];

const circlesAt = (cx, cy) => RADII.map((r) => circle(cx, cy, r));

const gridAt = (cx, cy, sx, sy) => [
  ...[-2, -1, 0, 1, 2].map((k) => line(-100, cy + k * sy, 1540, cy + k * sy)),
  ...[-2, -1, 0, 1, 2].map((k) => line(cx + k * sx, -100, cx + k * sx, 1000)),
];

const stripesAt = (cx, cy, deg, gap) => {
  const rad = (deg * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  const nx = -uy;
  const ny = ux;
  const reach = 1050;
  return Array.from({ length: 10 }, (_, i) => {
    const off = (i - 4.5) * gap;
    const px = cx + nx * off;
    const py = cy + ny * off;
    return line(px - ux * reach, py - uy * reach, px + ux * reach, py + uy * reach);
  });
};

const diamondsAt = (cx, cy, ratio) =>
  Array.from({ length: 10 }, (_, i) => {
    const rx = 75 * (i + 1);
    return diamond(cx, cy, rx, rx * ratio);
  });

const wavesAt = (cy, gap, amp, wavelength, phaseStep) =>
  Array.from({ length: 10 }, (_, i) =>
    wave(cy + (i - 4.5) * gap, amp, wavelength, i * phaseStep)
  );

const DESIGNS = {
  software: {
    home: () => circlesAt(720, 450),
    about: () => gridAt(720, 450, 180, 140),
    services: () => stripesAt(720, 470, -28, 135),
    works: () => diamondsAt(720, 450, 0.7),
    contact: () => wavesAt(450, 84, 28, 620, 0.55),
  },
  creative: {
    home: () => circlesAt(420, 350),
    about: () => stripesAt(720, 450, 26, 140),
    services: () => gridAt(860, 450, 180, 140),
    works: () => diamondsAt(520, 690, 0.72),
    contact: () => wavesAt(450, 88, 32, 780, -0.4),
  },
};

const RINGS_MASK =
  "radial-gradient(ellipse 88% 74% at 50% 46%, black 8%, transparent 84%)";

const STRAND_TIMING = [
  { duration: 9, delay: -1.2 },
  { duration: 12, delay: -4 },
  { duration: 10.5, delay: -7.5 },
  { duration: 14, delay: -2 },
  { duration: 11.5, delay: -9 },
  { duration: 16, delay: -5.5 },
  { duration: 13, delay: -3.2 },
  { duration: 15, delay: -10.5 },
  { duration: 9.5, delay: -6.4 },
  { duration: 12.5, delay: -8.2 },
];

const fmt = (n) => n.toFixed(1);

const toPath = (pts) => {
  let d = `M${fmt(pts[0][0])} ${fmt(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    d += ` L${fmt(pts[i][0])} ${fmt(pts[i][1])}`;
  }
  return d;
};

const pathLength = (pts) => {
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  }
  return len;
};

export default function SectionEnvironment({
  branchKey = "software",
  section = "home",
}) {
  const branches = ENVIRONMENTS[branchKey] ?? ENVIRONMENTS.software;
  const env = branches[section] ?? branches.home;
  const designs = DESIGNS[branchKey] ?? DESIGNS.software;
  const build = designs[section] ?? designs.home;
  const strands = build();

  return (
    <div
      aria-hidden="true"
      data-section-env={section}
      data-env-branch={branchKey}
      data-env-design={`${branchKey}-${section}`}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <motion.div
        data-env-rings
        className="absolute inset-0 will-change-transform"
        style={{
          maskImage: RINGS_MASK,
          WebkitMaskImage: RINGS_MASK,
        }}
        initial={false}
        animate={{
          opacity: env.opacity,
          x: `${env.x}%`,
          y: `${env.y}%`,
          scale: 1,
        }}
        transition={TRANSITION}
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {strands.map((pts, i) => {
            const d = `path("${toPath(pts)}")`;
            const len = pathLength(pts);
            const dash = Math.min(0.48, Math.max(0.045, 150 / len));
            const timing = STRAND_TIMING[i];
            return (
              <g
                key={i}
                className="env-strand"
                style={{
                  "--strand-step": `${i * 55}ms`,
                  "--strand-dash": `${dash.toFixed(3)} ${(1 - dash).toFixed(3)}`,
                  "--snake-duration": `${timing.duration}s`,
                  "--snake-delay": `${timing.delay}s`,
                }}
              >
                <path className="env-line" style={{ d }} />
                <path className="env-snake" pathLength="1" style={{ d }} />
              </g>
            );
          })}
        </svg>
      </motion.div>
    </div>
  );
}
