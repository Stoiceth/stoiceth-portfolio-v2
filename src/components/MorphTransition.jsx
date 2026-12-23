import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MORPH_TIMING } from "../lib/sectionMorph";

const EASE_OUT = [0.19, 1, 0.22, 1];

/**
 * A minimal full-screen wash that carries the whole-section morph: a soft
 * accent glow blooms from the selected nav item, briefly deepens the dark
 * backdrop at the swap, then lifts to reveal the incoming section.
 */
export default function MorphTransition({ morph, onSwap, onDone }) {
  const [phase, setPhase] = useState("depart");
  const [viewport] = useState(() => ({
    width: typeof window !== "undefined" ? window.innerWidth : 1440,
    height: typeof window !== "undefined" ? window.innerHeight : 900,
  }));

  useEffect(() => {
    const swapTimer = setTimeout(() => {
      setPhase("arrive");
      onSwap();
    }, MORPH_TIMING.depart);

    const doneTimer = setTimeout(() => onDone(), MORPH_TIMING.total);

    return () => {
      clearTimeout(swapTimer);
      clearTimeout(doneTimer);
    };
  }, [onSwap, onDone]);

  const { left, top, width, height } = morph.origin;
  const originX = Math.min(
    100,
    Math.max(0, ((left + width / 2) / viewport.width) * 100)
  );
  const originY = Math.min(
    100,
    Math.max(0, ((top + height / 2) / viewport.height) * 100)
  );

  const arriving = phase === "arrive";

  return (
    <div
      aria-hidden="true"
      data-morph-overlay
      data-morph-phase={phase}
      className="pointer-events-none fixed inset-0 z-[45] select-none overflow-hidden"
    >
      <motion.div
        data-morph-veil
        className="absolute inset-0 bg-[#02040a]"
        initial={{ opacity: 0 }}
        animate={{ opacity: arriving ? 0 : 0.22 }}
        transition={{
          duration: (arriving ? Math.min(MORPH_TIMING.arrive, 320) : MORPH_TIMING.depart) / 1000,
          ease: arriving ? "easeOut" : "easeIn",
        }}
      />

      <motion.div
        data-morph-glow
        className="absolute inset-0 will-change-transform"
        style={{
          backgroundImage: `radial-gradient(58vmax 58vmax at ${originX}% ${originY}%, rgb(var(--accent-rgb) / 0.38), rgb(var(--accent-rgb) / 0.11) 40%, transparent 70%)`,
          transformOrigin: `${originX}% ${originY}%`,
        }}
        initial={{ opacity: 0, scale: 0.66 }}
        animate={
          arriving
            ? { opacity: 0, scale: 1.22 }
            : { opacity: 1, scale: 1 }
        }
        transition={
          arriving
            ? {
                duration: MORPH_TIMING.arrive / 1000,
                ease: "easeOut",
              }
            : { duration: MORPH_TIMING.depart / 1000, ease: EASE_OUT }
        }
      />
    </div>
  );
}
