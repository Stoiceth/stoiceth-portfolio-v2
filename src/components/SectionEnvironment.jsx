import { motion } from "framer-motion";

const EASE = [0.19, 1, 0.22, 1];
const TRANSITION = { duration: 1.05, ease: EASE };

const l = (opacity, x = 0, y = 0, scale = 1) => ({
  opacity,
  x,
  y,
  scale,
});

// One quiet accent glow drifts and breathes per section. No grids, dots,
// scanlines, rings, or frames — just a soft light that follows the path.
const ENVIRONMENTS = {
  software: {
    home: l(0.95, -8, -6, 1.08),
    about: l(0.78, 10, 4, 1.22),
    services: l(0.86, -6, 8, 1.0),
    works: l(0.72, 8, -4, 1.28),
    contact: l(0.9, 0, 4, 1.15),
  },
  creative: {
    home: l(0.95, 6, -4, 1.15),
    about: l(0.76, -8, 4, 1.0),
    services: l(0.86, 8, 8, 1.22),
    works: l(0.74, -8, -4, 1.05),
    contact: l(0.9, 0, 6, 1.18),
  },
};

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
      <motion.div
        data-env-glow
        className="absolute inset-0 will-change-transform"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 52% 50% at 50% 48%, rgb(var(--accent-rgb) / 0.28) 0%, rgb(var(--accent-rgb) / 0.09) 44%, transparent 72%)",
        }}
        initial={false}
        animate={{
          opacity: env.opacity,
          x: `${env.x}%`,
          y: `${env.y}%`,
          scale: env.scale,
        }}
        transition={TRANSITION}
      />
    </div>
  );
}
