import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaCode, FaFilm } from "react-icons/fa";

const EASE = [0.76, 0, 0.24, 1];

const PATHS = [
  {
    key: "software",
    index: "01",
    kicker: "Software Development",
    titleTop: "Software",
    titleBottom: "Dev",
    description:
      "Web apps, games, and tools built with clean code and thoughtful systems.",
    tags: ["React", "Python", "C#", "C++", "Supabase"],
    cta: "Enter software portfolio",
    href: "/software",
    rgb: "96 165 250",
    icon: FaCode,
    background:
      "radial-gradient(120% 100% at 12% 100%, rgba(37,99,235,0.4) 0%, rgba(2,6,23,0) 58%), linear-gradient(135deg, #020617 0%, #04091a 55%, #0a1430 100%)",
    edge: "right",
    grid: true,
  },
  {
    key: "creative",
    index: "02",
    kicker: "Creativity & Design",
    titleTop: "Creative",
    titleBottom: "Works",
    description:
      "Video editing, motion graphics, and pubmats crafted to tell stories that stick.",
    tags: ["Video Editing", "Motion", "Pubmats"],
    cta: "Enter creative portfolio",
    href: "/creative",
    rgb: "248 113 113",
    icon: FaFilm,
    background:
      "radial-gradient(120% 100% at 88% 100%, rgba(220,38,38,0.4) 0%, rgba(10,4,4,0) 58%), linear-gradient(225deg, #0a0404 0%, #120506 55%, #23090a 100%)",
    edge: "left",
    grid: false,
  },
];

const GRID_STYLE = {
  backgroundImage:
    "linear-gradient(rgba(96,165,250,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.1) 1px, transparent 1px)",
  backgroundSize: "60px 60px",
  maskImage:
    "radial-gradient(ellipse 95% 85% at 35% 45%, black 25%, transparent 88%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 95% 85% at 35% 45%, black 25%, transparent 88%)",
};

export default function Gate({
  phase,
  target,
  onSelect,
  onEnterComplete,
  onExpandComplete,
  onFadeComplete,
}) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(null);
  const callbacks = useRef({});

  callbacks.current = { onEnterComplete, onExpandComplete, onFadeComplete };

  const enterMs = reduced ? 60 : 850;
  const expandMs = reduced ? 80 : 740;
  const fadeMs = reduced ? 60 : 460;

  useEffect(() => {
    if (phase === "entering") {
      const timer = setTimeout(() => callbacks.current.onEnterComplete?.(), enterMs);
      return () => clearTimeout(timer);
    }

    if (phase === "expanding") {
      const timer = setTimeout(() => callbacks.current.onExpandComplete?.(), expandMs);
      return () => clearTimeout(timer);
    }

    if (phase === "fading") {
      const timer = setTimeout(() => callbacks.current.onFadeComplete?.(), fadeMs + 40);
      return () => clearTimeout(timer);
    }

    return undefined;
  }, [phase, enterMs, expandMs, fadeMs]);

  const isExpanding = phase === "expanding";
  const isFading = phase === "fading";
  const isOpen = phase === "open";

  const revealDelay = reduced ? 0 : 0.12;

  const getGrow = (key) => {
    if (isExpanding) return target === key ? 1 : 0;
    if (isOpen && hovered) return hovered === key ? 1.26 : 0.74;
    return 1;
  };

  return (
    <motion.div
      animate={{ opacity: isFading ? 0 : 1 }}
      transition={{ duration: fadeMs / 1000, ease: "easeInOut" }}
      style={{ pointerEvents: isFading ? "none" : "auto" }}
      className="fixed inset-0 z-[80] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Choose your path"
    >
      {/* Top bar */}
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "entering" ? 0 : 1 }}
        transition={{
          duration: reduced ? 0.01 : 0.4,
          delay: phase === "entering" ? 0 : revealDelay,
        }}
        className="relative z-30 flex h-14 shrink-0 items-center justify-between border-b border-white/10 bg-black px-5 sm:h-16 sm:px-8"
      >
        <div className="flex items-center gap-3">
          <img
            src="/images/logo.webp"
            alt=""
            width="32"
            height="32"
            className="h-8 w-8 rounded-full border border-white/15 object-cover"
          />
          <span className="text-sm font-black tracking-[4px] text-white sm:text-base">
            STOI
            <span className="bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
              C
            </span>
            ETH
          </span>
        </div>

        <span className="pointer-events-none absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-bold uppercase tracking-[5px] text-gray-400 sm:flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/60"></span>
          Choose your path
        </span>

        <span className="hidden text-[10px] font-bold uppercase tracking-[3px] text-gray-400 md:inline">
          Two disciplines · One creator
        </span>
      </motion.header>

      {/* Split panels */}
      <div
        className="relative flex min-h-0 flex-1 flex-col md:flex-row"
        role="group"
        aria-label="Portfolio paths"
      >
        {PATHS.map((path, pathIndex) => {
          const Icon = path.icon;
          const isTarget = target === path.key;
          const isLoser = isExpanding && target && !isTarget;
          const active = hovered === path.key || (isExpanding && isTarget);
          const fromLeft = pathIndex === 0;

          return (
            <motion.a
              key={path.key}
              href={path.href}
              onClick={(event) => {
                if (
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey ||
                  event.button !== 0
                ) {
                  return;
                }
                event.preventDefault();
                if (isOpen) onSelect(path.key);
              }}
              onMouseEnter={() => isOpen && setHovered(path.key)}
              onMouseLeave={() =>
                setHovered((current) => (current === path.key ? null : current))
              }
              onFocus={() => isOpen && setHovered(path.key)}
              onBlur={() =>
                setHovered((current) => (current === path.key ? null : current))
              }
              initial={{ x: reduced ? 0 : fromLeft ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              transition={{ duration: reduced ? 0.01 : 0.85, ease: EASE }}
              tabIndex={isOpen ? 0 : -1}
              aria-hidden={!isOpen ? "true" : undefined}
              className={`group relative flex min-h-0 min-w-0 basis-0 cursor-pointer flex-col overflow-hidden p-5 outline-none sm:p-8 md:p-10 lg:p-14 ${
                path.edge === "right"
                  ? "border-b border-white/10 md:border-b-0 md:border-r"
                  : ""
              } ${
                active ? "z-10" : ""
              }`}
              style={{
                "--panel-rgb": path.rgb,
                flexGrow: getGrow(path.key),
                flexBasis: 0,
                background: path.background,
                transitionProperty: "flex-grow, border-color",
                transitionDuration: reduced
                  ? "0.01ms"
                  : isExpanding
                    ? "720ms"
                    : "650ms",
                transitionTimingFunction: "cubic-bezier(0.76, 0, 0.24, 1)",
              }}
            >
              {/* Background decoration */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                {path.grid && (
                  <div
                    className="absolute inset-0"
                    style={GRID_STYLE}
                  ></div>
                )}

                {!path.grid && (
                  <div
                    className="absolute inset-0 opacity-60"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
                      backgroundSize: "22px 22px",
                      maskImage:
                        "radial-gradient(ellipse 95% 85% at 65% 45%, black 20%, transparent 85%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 95% 85% at 65% 45%, black 20%, transparent 85%)",
                    }}
                  ></div>
                )}

                <motion.div
                  animate={{ opacity: active ? 0.85 : 0.45, scale: active ? 1.12 : 1 }}
                  transition={{ duration: reduced ? 0.01 : 0.7, ease: EASE }}
                  className={`absolute h-[420px] w-[420px] rounded-full blur-[130px] ${
                    fromLeft
                      ? "-bottom-36 -left-24"
                      : "-bottom-36 -right-24"
                  }`}
                  style={{ backgroundColor: "rgb(var(--panel-rgb) / 0.42)" }}
                ></motion.div>

                {/* Watermark / film-strip decoration */}
                {path.key === "software" ? (
                  <span className="absolute right-4 top-20 hidden select-none font-mono text-[9rem] font-black leading-none text-white/[0.035] lg:block xl:text-[12rem]">
                    &lt;/&gt;
                  </span>
                ) : (
                  <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-2 opacity-50 lg:flex">
                    {Array.from({ length: 9 }).map((_, index) => (
                      <span
                        key={index}
                        className="h-4 w-8 rounded-[5px] border border-white/15 bg-white/[0.03]"
                      ></span>
                    ))}
                  </div>
                )}

                <span className="absolute right-6 top-6 hidden select-none text-[7rem] font-black leading-none text-white/[0.025] sm:block lg:text-[9rem]">
                  {path.index}
                </span>
              </div>

              {/* Panel content */}
              <motion.div
                initial={{ opacity: 0, y: reduced ? 0 : 24 }}
                animate={{
                  opacity: phase === "entering" ? 0 : isLoser ? 0 : 1,
                  y: phase === "entering" ? (reduced ? 0 : 24) : 0,
                  scale: isExpanding && isTarget && !reduced ? 1.04 : 1,
                }}
                transition={{
                  duration: reduced ? 0.01 : isLoser ? 0.32 : 0.55,
                  delay:
                    phase === "entering" || isExpanding
                      ? 0
                      : phase === "open"
                        ? revealDelay
                        : 0,
                  ease: EASE,
                }}
                className="relative z-10 flex h-full flex-col justify-between gap-5"
              >
                {/* Top meta */}
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-white/70 sm:text-xs sm:tracking-[4px]">
                    <span
                      className="font-mono text-xs sm:text-sm"
                      style={{ color: "rgb(var(--panel-rgb))" }}
                    >
                      {path.index}
                    </span>
                    <span className="h-px w-6 bg-white/25 sm:w-8"></span>
                    {path.kicker}
                  </span>

                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-md sm:h-12 sm:w-12"
                    style={{ color: "rgb(var(--panel-rgb))" }}
                  >
                    <Icon aria-hidden="true" className="text-base sm:text-lg" />
                  </span>
                </div>

                {/* Title block */}
                <div className="my-auto">
                  <h2 className="font-black uppercase leading-[0.84] tracking-[-0.05em]">
                    <span className="block text-[clamp(2.4rem,12vw,3.6rem)] text-white md:text-[clamp(2.6rem,5.4vw,5rem)] xl:text-[clamp(4rem,6.6vw,8rem)]">
                      {path.titleTop}
                    </span>
                    <span
                      className="block text-[clamp(2.4rem,12vw,3.6rem)] md:text-[clamp(2.6rem,5.4vw,5rem)] xl:text-[clamp(4rem,6.6vw,8rem)]"
                      style={{
                        color: "rgb(var(--panel-rgb))",
                        textShadow: "0 0 55px rgb(var(--panel-rgb) / 0.45)",
                      }}
                    >
                      {path.titleBottom}
                    </span>
                  </h2>

                  <p className="mt-4 max-w-md text-xs leading-relaxed text-gray-300 sm:mt-6 sm:text-sm md:text-base">
                    {path.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                    {path.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[2px] text-gray-200 sm:px-3 sm:py-1.5 sm:text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA row */}
                <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4 sm:pt-5">
                  <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-gray-300 sm:text-xs sm:tracking-[3px]">
                    {path.cta}
                  </span>
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-black transition-transform duration-500 group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 sm:h-12 sm:w-12"
                    style={{
                      backgroundColor: "rgb(var(--panel-rgb))",
                      boxShadow: "0 0 28px rgb(var(--panel-rgb) / 0.45)",
                    }}
                  >
                    <FaArrowRight aria-hidden="true" className="text-sm" />
                  </span>
                </div>
              </motion.div>

              {/* Accent edge highlight */}
              <motion.span
                aria-hidden="true"
                animate={{ opacity: active ? 1 : 0 }}
                transition={{ duration: reduced ? 0.01 : 0.4 }}
                className={`pointer-events-none absolute inset-y-0 z-20 w-[2px] ${
                  path.edge === "right" ? "right-0" : "left-0"
                }`}
                style={{
                  background: `linear-gradient(to bottom, transparent, rgb(var(--panel-rgb) / 0.9), transparent)`,
                }}
              ></motion.span>
            </motion.a>
          );
        })}
      </div>
    </motion.div>
  );
}
