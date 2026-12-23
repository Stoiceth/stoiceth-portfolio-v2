import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SECTION_META } from "../data/portfolio";

const EASE = [0.19, 1, 0.22, 1];

export const MORPH_TIMING = {
  gather: 420,
  expand: 340,
  fade: 300,
  total: 1240,
};

const FADE_START = MORPH_TIMING.gather + MORPH_TIMING.expand;

export default function MorphTransition({
  morph,
  branchLabel,
  onSwap,
  onDone,
}) {
  const [phase, setPhase] = useState("gather");
  const [viewport] = useState(() => ({
    width: typeof window !== "undefined" ? window.innerWidth : 1440,
    height: typeof window !== "undefined" ? window.innerHeight : 900,
  }));

  useEffect(() => {
    const swapTimer = setTimeout(() => {
      setPhase("reveal");
      onSwap();
    }, MORPH_TIMING.gather);
    const fadeTimer = setTimeout(() => setPhase("fade"), FADE_START);
    const doneTimer = setTimeout(() => onDone(), MORPH_TIMING.total);

    return () => {
      clearTimeout(swapTimer);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onSwap, onDone]);

  const meta = SECTION_META[morph.to] ?? {
    index: "",
    label: "",
    caption: "",
  };
  const { width: vw, height: vh } = viewport;

  const bandWidth = Math.min(vw - 32, 1040);
  const bandHeight = Math.min(Math.max(vh * 0.28, 172), 286);
  const bandLeft = (vw - bandWidth) / 2;
  const bandTop = (vh - bandHeight) / 2 - vh * 0.03;

  const start = {
    left: Math.max(0, morph.origin.left - 14),
    top: Math.max(0, morph.origin.top - 9),
    width: Math.max(24, morph.origin.width + 28),
    height: Math.max(24, morph.origin.height + 18),
    borderRadius: 999,
    opacity: 0.35,
    scale: 1,
  };

  const band = {
    left: bandLeft,
    top: bandTop,
    width: bandWidth,
    height: bandHeight,
    borderRadius: 34,
    opacity: 1,
    scale: 1,
  };

  const full = {
    left: 0,
    top: 0,
    width: vw,
    height: vh,
    borderRadius: 0,
    opacity: 1,
    scale: 1,
  };

  const leave = { ...full, opacity: 0, scale: 1.04 };

  const barAnimate =
    phase === "gather" ? band : phase === "reveal" ? full : leave;
  const barTransition =
    phase === "gather"
      ? { duration: MORPH_TIMING.gather / 1000, ease: EASE }
      : phase === "reveal"
        ? { duration: MORPH_TIMING.expand / 1000, ease: EASE }
        : { duration: MORPH_TIMING.fade / 1000, ease: "easeInOut" };

  const backdropAnimate = {
    opacity: phase === "gather" ? 0.58 : phase === "reveal" ? 0.84 : 0,
  };
  const backdropTransition =
    phase === "gather"
      ? { duration: 0.34, ease: "easeOut" }
      : phase === "reveal"
        ? { duration: MORPH_TIMING.expand / 1000, ease: "easeInOut" }
        : { duration: MORPH_TIMING.fade / 1000, ease: "easeInOut" };

  return (
    <div
      aria-hidden="true"
      data-morph-overlay
      data-morph-phase={phase}
      className="pointer-events-none fixed inset-0 z-[45] select-none overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-[#01030a]"
        initial={{ opacity: 0 }}
        animate={backdropAnimate}
        transition={backdropTransition}
      />

      <motion.div
        data-morph-bar
        initial={start}
        animate={barAnimate}
        transition={barTransition}
        className="absolute z-10 overflow-hidden border border-white/15 shadow-[0_35px_120px_rgba(0,0,0,0.7),0_0_90px_rgb(var(--accent-rgb)/0.32)] will-change-transform"
        style={{
          background:
            "radial-gradient(120% 170% at 16% 18%, rgb(var(--accent-rgb) / 0.55), transparent 56%), linear-gradient(135deg, #071021 0%, #030611 52%, #010206 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1/4 animate-[morphPatternDrift_1.2s_ease-out_both] opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--accent-rgb) / 0.45) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--accent-rgb) / 0.45) 1px, transparent 1px)",
            backgroundSize: "46px 46px",
            maskImage:
              "radial-gradient(ellipse 70% 80% at 50% 50%, black, transparent 82%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 80% at 50% 50%, black, transparent 82%)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/80 to-transparent"
        />

        <motion.div
          className="relative z-10 mx-auto flex h-full w-full max-w-5xl items-center justify-between gap-4 px-6 sm:px-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "fade" ? 0 : 1 }}
          transition={
            phase === "gather"
              ? { duration: 0.24, delay: 0.16, ease: "easeOut" }
              : { duration: 0.18, ease: "easeIn" }
          }
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[4px] text-white/70 sm:text-xs">
              {branchLabel} · {meta.index}
            </p>
            <p className="mt-1.5 text-3xl font-black uppercase leading-none tracking-[-0.04em] text-white sm:text-5xl">
              {meta.label}
            </p>
            <p className="mt-2.5 hidden text-[11px] font-semibold uppercase tracking-[2px] text-white/60 sm:block">
              {meta.caption}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xl text-white/50 sm:inline">
              {morph.direction === "down" ? "↓" : "↑"}
            </span>
            <span className="font-mono text-4xl font-black leading-none text-accent sm:text-6xl">
              {meta.index}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
