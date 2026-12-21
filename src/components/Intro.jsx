import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const LOGO_TEXT = "STOICETH";
const STAGES = [
  { at: 0, label: "PREPARING EXPERIENCE" },
  { at: 650, label: "LOADING PORTFOLIO" },
  { at: 1250, label: "WELCOME" },
];
const INTRO_DURATION = 1900;

export default function Intro({ onFinish }) {
  const [typedLogo, setTypedLogo] = useState("");
  const [stageIndex, setStageIndex] = useState(0);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onFinish();
  }, [onFinish]);

  useEffect(() => {
    const typing = setInterval(() => {
      setTypedLogo((current) => {
        const next = LOGO_TEXT.slice(0, current.length + 1);
        if (next.length >= LOGO_TEXT.length) clearInterval(typing);
        return next;
      });
    }, 85);

    const stageTimers = STAGES.slice(1).map((stage, index) =>
      setTimeout(() => setStageIndex(index + 1), stage.at)
    );
    const doneTimer = setTimeout(finish, INTRO_DURATION);

    const onKeyDown = (event) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearInterval(typing);
      stageTimers.forEach(clearTimeout);
      clearTimeout(doneTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [finish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        y: "-100%",
        opacity: 0.85,
        transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
      }}
      onClick={finish}
      role="dialog"
      aria-modal="true"
      aria-label="Intro animation"
      className="fixed inset-0 z-[9999] flex cursor-pointer items-center justify-center bg-black"
    >
      <div className="text-center">
        <h1
          aria-label="Stoiceth"
          className="whitespace-nowrap px-6 text-[2rem] font-black tracking-[5px] text-white sm:text-5xl sm:tracking-[10px] md:text-6xl md:tracking-[12px] lg:text-7xl"
        >
          {typedLogo.split("").map((char, index) => (
            <span
              key={index}
              className={
                char === "C"
                  ? "accent-text-glow-lg inline-block animate-[pulseC_0.45s_ease_1.2s_1] text-accent"
                  : "inline-block"
              }
            >
              {char}
            </span>
          ))}
        </h1>

        <div className="mx-auto mt-5 h-[2px] w-36 animate-pulse bg-gradient-to-r from-transparent via-accent to-transparent"></div>

        <div className="mt-10 flex flex-col items-center gap-5">
          <p
            key={stageIndex}
            className="animate-[heroFadeUp_0.4s_ease] text-[11px] uppercase tracking-[8px] text-gray-400"
          >
            {STAGES[stageIndex].label}
          </p>

          <div className="h-[3px] w-64 overflow-hidden rounded-full bg-white/10">
            <div className="h-full animate-[loadBar_1.9s_linear_forwards] rounded-full bg-gradient-to-r from-accent to-accent/70"></div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={finish}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[3px] text-gray-300 transition-colors hover:border-accent/60 hover:text-white sm:bottom-8 sm:left-auto sm:right-8 sm:translate-x-0"
      >
        Skip intro →
      </button>
    </motion.div>
  );
}
