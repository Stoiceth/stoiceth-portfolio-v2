import { motion } from "framer-motion";

const EASE = [0.19, 1, 0.22, 1];
const TRANSITION = { duration: 1.05, ease: EASE };

const l = (opacity, x = 0, y = 0, scale = 1, rotate = 0) => ({
  opacity,
  x,
  y,
  scale,
  rotate,
});

// Each section owns a different ambient environment. Every layer stays mounted,
// so switching sections moves, rotates, scales, and reshapes the surroundings
// instead of swapping one static background for another.
const ENVIRONMENTS = {
  software: {
    home: {
      grid: l(0.32),
      dots: l(0),
      scan: l(0),
      rings: l(0),
      beam: l(0, 0, 0, 1, -14),
      frames: l(0),
      spot: l(0.34, -26, -20, 1.1),
    },
    about: {
      grid: l(0.12, -4, 4, 1.25, 90),
      dots: l(0),
      scan: l(0.22),
      rings: l(0.22, 28, -16, 0.85),
      beam: l(0.1, 0, 0, 1.1, 8),
      frames: l(0),
      spot: l(0.24, -24, -8, 0.9),
    },
    services: {
      grid: l(0.1),
      dots: l(0.32),
      scan: l(0),
      rings: l(0.22, 28, 22, 1.05, 20),
      beam: l(0.06, 0, 10, 1.1, -8),
      frames: l(0),
      spot: l(0.26, 24, 16, 1.2),
    },
    works: {
      grid: l(0.22, 0, 0, 1.35, -12),
      dots: l(0.16),
      scan: l(0),
      rings: l(0.14, -24, 20, 1.2, 45),
      beam: l(0, -8, 6, 1.1, 14),
      frames: l(0.36, 0, 0, 1, -8),
      spot: l(0.28, 22, -8, 1.25),
    },
    contact: {
      grid: l(0.09, 0, 0, 1.1, 45),
      dots: l(0.16),
      scan: l(0),
      rings: l(0.34, 0, 0, 1.25),
      beam: l(0.14, 0, 0, 1.1, -14),
      frames: l(0),
      spot: l(0.3, 0, 0, 1.1),
    },
  },
  creative: {
    home: {
      grid: l(0),
      dots: l(0.18),
      scan: l(0.14),
      rings: l(0.16, -18, -10, 0.9),
      beam: l(0.24, 0, -6, 1.25, -16),
      frames: l(0),
      spot: l(0.36, 20, -12, 1.35),
    },
    about: {
      grid: l(0),
      dots: l(0.12),
      scan: l(0.16),
      rings: l(0.2, -24, 0, 0.9),
      beam: l(0.26, -6, 0, 1.2, 12),
      frames: l(0),
      spot: l(0.34, -22, -6, 1.15),
    },
    services: {
      grid: l(0),
      dots: l(0.2),
      scan: l(0.24, 0, 0, 1, -2),
      rings: l(0.14, 22, 18),
      beam: l(0.12, 0, 26, 1, 0),
      frames: l(0),
      spot: l(0.3, 22, -16, 1.3),
    },
    works: {
      grid: l(0),
      dots: l(0.22),
      scan: l(0),
      rings: l(0.16, 20, 12, 1.1),
      beam: l(0.12, 0, 0, 1.1, -20),
      frames: l(0.36, 0, 0, 1.05, 8),
      spot: l(0.32, 18, -8, 1.25),
    },
    contact: {
      grid: l(0),
      dots: l(0.14),
      scan: l(0.12),
      rings: l(0.32, 0, 0, 1.2),
      beam: l(0.2, 0, 0, 1.1, -16),
      frames: l(0),
      spot: l(0.34, 0, 0, 1.2),
    },
  },
};

const RADIAL_MASK =
  "radial-gradient(ellipse 88% 74% at 50% 46%, black 8%, transparent 84%)";
const SCAN_MASK =
  "linear-gradient(180deg, transparent 0%, black 18%, black 82%, transparent 100%)";

function EnvLayer({ config, style, className = "", children }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 will-change-transform ${className}`}
      style={style}
      initial={false}
      animate={{
        opacity: config.opacity,
        x: `${config.x}%`,
        y: `${config.y}%`,
        scale: config.scale,
        rotate: config.rotate,
      }}
      transition={TRANSITION}
    >
      {children}
    </motion.div>
  );
}

const FRAMES = [
  {
    style: {
      transform: "translate(calc(-50% - 34px), calc(-50% - 26px)) rotate(-6deg)",
      opacity: 0.9,
    },
  },
  {
    style: {
      transform: "translate(calc(-50% + 28px), calc(-50% + 22px)) rotate(4deg)",
      opacity: 0.65,
    },
  },
  {
    style: {
      transform: "translate(calc(-50% + 6px), calc(-50% - 2px)) rotate(-2deg)",
      opacity: 0.45,
    },
  },
];

export default function SectionEnvironment({
  branchKey = "software",
  section = "home",
}) {
  const branches = ENVIRONMENTS[branchKey] ?? ENVIRONMENTS.software;
  const env = branches[section] ?? branches.home;

  return (
    <div
      aria-hidden="true"
      data-section-env={section}
      data-env-branch={branchKey}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <EnvLayer
        config={env.spot}
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgb(var(--accent-rgb) / 0.85) 0%, rgb(var(--accent-rgb) / 0.3) 30%, transparent 64%)",
        }}
      />

      <EnvLayer
        config={env.grid}
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--accent-rgb) / 0.55) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--accent-rgb) / 0.55) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: RADIAL_MASK,
          WebkitMaskImage: RADIAL_MASK,
        }}
      />

      <EnvLayer
        config={env.dots}
        style={{
          backgroundImage:
            "radial-gradient(rgb(var(--accent-rgb) / 0.9) 1.5px, transparent 1.6px)",
          backgroundSize: "28px 28px",
          maskImage: RADIAL_MASK,
          WebkitMaskImage: RADIAL_MASK,
        }}
      />

      <EnvLayer
        config={env.scan}
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgb(var(--accent-rgb) / 0.8) 0px, rgb(var(--accent-rgb) / 0.8) 1px, transparent 1px, transparent 8px)",
          maskImage: SCAN_MASK,
          WebkitMaskImage: SCAN_MASK,
        }}
      />

      <EnvLayer
        config={env.beam}
        className="mix-blend-screen"
        style={{
          backgroundImage:
            "linear-gradient(104deg, transparent 24%, rgb(var(--accent-rgb) / 0.6) 46%, rgb(var(--accent-rgb) / 0.22) 58%, transparent 78%)",
          maskImage:
            "radial-gradient(ellipse 82% 68% at 50% 48%, black 15%, transparent 88%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 82% 68% at 50% 48%, black 15%, transparent 88%)",
        }}
      />

      <EnvLayer
        config={env.rings}
        style={{
          backgroundImage:
            "repeating-radial-gradient(circle at 50% 50%, transparent 0px, transparent 74px, rgb(var(--accent-rgb) / 0.7) 74px, rgb(var(--accent-rgb) / 0.7) 76px, transparent 76px, transparent 152px)",
          maskImage: RADIAL_MASK,
          WebkitMaskImage: RADIAL_MASK,
        }}
      />

      <EnvLayer config={env.frames}>
        {FRAMES.map((frame, index) => (
          <span
            key={index}
            className="absolute left-1/2 top-1/2 h-[34vmin] w-[47vmin] rounded-[3rem] border border-accent"
            style={{ ...frame.style, opacity: frame.opacity }}
          />
        ))}
      </EnvLayer>
    </div>
  );
}
