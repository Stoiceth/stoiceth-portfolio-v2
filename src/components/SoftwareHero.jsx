import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaCode, FaJava } from "react-icons/fa";
import { SiReact, SiPython, SiSharp, SiCplusplus } from "react-icons/si";

const TOKEN_COLORS = {
  key: "text-purple-400",
  prop: "text-sky-300",
  str: "text-emerald-300",
  punc: "text-gray-400",
};

const CODE_LINES = [
  [
    ["const ", "key"],
    ["developer", "prop"],
    [" = {", "punc"],
  ],
  [
    ["  name", "prop"],
    [": ", "punc"],
    ['"Zeth Laurence Manalo"', "str"],
    [",", "punc"],
  ],
  [
    ["  alias", "prop"],
    [": ", "punc"],
    ['"Stoiceth"', "str"],
    [",", "punc"],
  ],
  [
    ["  role", "prop"],
    [": ", "punc"],
    ['"Software Developer"', "str"],
    [",", "punc"],
  ],
  [
    ["  education", "prop"],
    [": ", "punc"],
    ['"BS Computer Engineering"', "str"],
    [",", "punc"],
  ],
  [
    ["  stack", "prop"],
    [": [", "punc"],
    ['"React"', "str"],
    [", ", "punc"],
    ['"Python"', "str"],
    [", ", "punc"],
    ['"C++"', "str"],
    [", ", "punc"],
    ['"C#"', "str"],
    [", ", "punc"],
    ['"Java"', "str"],
    ["],", "punc"],
  ],
  [
    ["  building", "prop"],
    [": [", "punc"],
    ['"My Peace"', "str"],
    [", ", "punc"],
    ['"JZ Coffee Co"', "str"],
    ["],", "punc"],
  ],
  [
    ["  openTo", "prop"],
    [": ", "punc"],
    ['"Freelance & collaborations"', "str"],
    [",", "punc"],
  ],
  [["};", "punc"]],
  [],
  [
    ["export default ", "key"],
    ["developer", "prop"],
    [";", "punc"],
  ],
];

const CHIPS = [
  {
    label: "React 19",
    icon: SiReact,
    color: "#61DAFB",
    className: "right-1 top-12 sm:-right-3 md:-right-6",
    delay: "0s",
  },
  {
    label: "Python",
    icon: SiPython,
    color: "#4B8BBE",
    className: "left-1 top-[42%] sm:-left-3 md:-left-6",
    delay: "1.4s",
  },
  {
    label: "Java",
    icon: FaJava,
    color: "#F89820",
    className: "bottom-24 right-1 sm:-right-4 md:-right-8",
    delay: "2.6s",
  },
  {
    label: "C#",
    icon: SiSharp,
    color: "#A179DC",
    className: "bottom-24 left-1 sm:-left-3 md:-left-7",
    delay: "3.6s",
  },
  {
    label: "C++",
    icon: SiCplusplus,
    color: "#659AD2",
    className: "top-[45%] right-1 sm:-right-3 md:-right-7",
    delay: "4.7s",
  },
];

export default function SoftwareHero({ ready, onNavigate }) {
  const prefersReducedMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const reveal = (delay) => ({
    initial: false,
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 },
    transition: { duration: 0.8, delay: ready ? delay : 0, ease: "easeOut" },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 md:pt-28 lg:pt-20"
    >
      {/* Subtle engineering grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgb(var(--accent-rgb) / 0.07) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--accent-rgb) / 0.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 42%, black 15%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 42%, black 15%, transparent 82%)",
        }}
      ></div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-screen-2xl flex-col items-center justify-start gap-8 px-6 py-10 md:px-12 lg:flex-row lg:justify-between lg:gap-6">
        {/* LEFT CONTENT */}
        <div className="relative w-full lg:w-[54%]">
          <div className="absolute left-[-160px] top-[-160px] h-[560px] w-[560px] rounded-full bg-accent/25 opacity-40 blur-[160px]"></div>

          <div className="relative z-10">
            <motion.p
              data-morph-item
              initial={false}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: ready ? 0.05 : 0, ease: "easeOut" }}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-accent/20 bg-white/[0.03] px-4 py-2 text-[11px] font-bold uppercase tracking-[4px] text-accent backdrop-blur-md md:text-xs"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent"></span>
              Open for software projects &amp; collaborations
            </motion.p>

            <h1
              data-morph-item
              className="relative z-10 font-black uppercase leading-[0.88] tracking-[-0.055em]"
            >
              <motion.span
                {...reveal(0.12)}
                className="block text-[2.7rem] text-white sm:text-[4.4rem] lg:text-[5.2rem] xl:text-[6.1rem]"
              >
                Building
              </motion.span>

              <motion.span
                {...reveal(0.24)}
                className="block text-[2.7rem] text-accent sm:text-[4.4rem] lg:text-[5.2rem] xl:text-[6.1rem]"
                style={{
                  textShadow:
                    "1px 1px 0 rgba(255,255,255,0.75), 4px 4px 22px rgba(0,0,0,0.65)",
                }}
              >
                Ideas Into
              </motion.span>

              <motion.span
                {...reveal(0.36)}
                className="block text-[2.7rem] text-white sm:text-[4.4rem] lg:text-[5.2rem] xl:text-[6.1rem]"
              >
                Software.
              </motion.span>
            </h1>

            <motion.p
              data-morph-item
              initial={false}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
              transition={{ duration: 0.8, delay: ready ? 0.55 : 0, ease: "easeOut" }}
              className="mt-8 max-w-2xl text-base leading-relaxed text-gray-300 md:text-xl"
            >
              Computer Engineering student and developer crafting modern web apps,
              playable games, and practical tools — clean code, thoughtful systems,
              and interfaces people enjoy using.
            </motion.p>

            <motion.div
              data-morph-item
              initial={false}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
              transition={{ duration: 0.8, delay: ready ? 0.7 : 0, ease: "easeOut" }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-5"
            >
              <button
                type="button"
                onClick={() => onNavigate("works")}
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-accent-strong px-8 py-4 font-bold text-white shadow-[0_0_25px] shadow-accent/45 transition-all duration-300 hover:scale-105 hover:brightness-90 md:px-10 md:py-5"
              >
                <span className="absolute inset-0 translate-x-[-120%] skew-x-12 bg-white/20 transition-transform duration-700 group-hover:translate-x-[120%]"></span>
                <span className="relative z-10">View Projects</span>
                <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-white/10 bg-white/[0.04] px-8 py-4 font-bold text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-accent/60 hover:bg-accent/10 hover:shadow-[0_0_30px] hover:shadow-accent/20 sm:w-fit md:px-10 md:py-5"
              >
                <span className="absolute inset-0 translate-x-[-120%] skew-x-12 bg-white/10 transition-transform duration-700 group-hover:translate-x-[120%]"></span>
                <span className="relative z-10">Let&apos;s Work Together</span>
                <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </motion.div>

            <motion.div
              data-morph-item
              data-morph-kind="text"
              initial={false}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: ready ? 0.85 : 0, ease: "easeOut" }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-semibold uppercase tracking-[2px] text-gray-400"
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent"></span>
                Web Applications
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent"></span>
                Games &amp; Interactive
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent"></span>
                Tools &amp; Automation
              </span>
            </motion.div>
          </div>
        </div>

        {/* RIGHT CODE WINDOW */}
        <motion.div
          initial={false}
          animate={
            ready
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.96, y: 40 }
          }
          transition={{ duration: 0.9, delay: ready ? 0.3 : 0, ease: "easeOut" }}
          onMouseMove={(event) => {
            if (prefersReducedMotion) return;
            const rect = event.currentTarget.getBoundingClientRect();
            setParallax({
              x: (event.clientX - rect.left) / rect.width - 0.5,
              y: (event.clientY - rect.top) / rect.height - 0.5,
            });
          }}
          onMouseLeave={() => setParallax({ x: 0, y: 0 })}
          className="relative flex w-full justify-center pb-24 pt-2 lg:w-[46%] lg:pb-20"
        >
          <div
            data-morph-item
            data-morph-kind="surface"
            className="relative w-full max-w-[600px]"
            style={{
              transform: `translate(${parallax.x * -14}px, ${parallax.y * -10}px)`,
              transition: "transform 250ms ease-out",
            }}
          >
            <div className="absolute -inset-8 rounded-[3rem] bg-accent/20 opacity-60 blur-[95px]"></div>

            {/* Editor window */}
            <div className="relative z-10 overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#080d19]/95 shadow-[0_35px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-colors duration-500 hover:border-accent/40 sm:rounded-[1.75rem]">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-3 py-2.5 sm:px-5 sm:py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] sm:h-3 sm:w-3"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e] sm:h-3 sm:w-3"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] sm:h-3 sm:w-3"></span>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 sm:px-3 sm:py-1.5">
                  <FaCode aria-hidden="true" className="text-[10px] text-sky-400 sm:text-[11px]" />
                  <span className="font-mono text-[10px] text-gray-300 sm:text-[11px]">
                    developer.js
                  </span>
                </div>

                <span className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[2px] text-gray-400 sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                  main
                </span>
              </div>

              <div className="overflow-x-auto p-4 font-mono text-[10.5px] leading-[1.8] sm:p-6 sm:text-xs lg:text-[13px]">
                {CODE_LINES.map((line, lineIndex) => (
                  <motion.div
                    key={lineIndex}
                    initial={false}
                    animate={
                      ready
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -12 }
                    }
                    transition={{
                      duration: 0.45,
                      delay: ready ? 0.5 + lineIndex * 0.07 : 0,
                      ease: "easeOut",
                    }}
                    className="flex gap-3 sm:gap-4"
                  >
                    <span className="w-4 shrink-0 select-none text-right text-white/20 sm:w-5">
                      {lineIndex + 1}
                    </span>
                    <span className="whitespace-pre text-gray-100">
                      {line.map(([text, kind], tokenIndex) => (
                        <span key={tokenIndex} className={TOKEN_COLORS[kind]}>
                          {text}
                        </span>
                      ))}
                      {lineIndex === CODE_LINES.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-[2px] animate-pulse bg-sky-400"
                        ></span>
                      )}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Floating tech chips */}
            {CHIPS.map((chip, index) => {
              const Icon = chip.icon;
              return (
                <div
                  key={chip.label}
                  aria-hidden="true"
                  className={`pointer-events-none absolute z-20 hidden animate-[float_6s_ease-in-out_infinite] items-center gap-2 rounded-2xl border border-white/10 bg-black/65 px-3.5 py-2.5 shadow-[0_14px_45px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:flex ${chip.className} ${
                    index >= 2 ? "sm:hidden lg:flex" : ""
                  }`}
                  style={{ animationDelay: chip.delay }}
                >
                  <Icon
                    aria-hidden="true"
                    className="text-base"
                    style={{ color: chip.color }}
                  />
                  <span className="text-xs font-bold text-white">{chip.label}</span>
                </div>
              );
            })}

            {/* Bottom status card */}
            <div className="absolute -bottom-7 left-1/2 z-30 w-[calc(100vw-3rem)] max-w-[430px] -translate-x-1/2 rounded-2xl border border-white/10 bg-black/65 px-5 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:-bottom-9">
              <p className="mb-1 text-[10px] uppercase tracking-[3px] text-gray-400">
                Currently building
              </p>
              <p className="text-xs font-bold text-white sm:text-sm">
                My Peace • JZ Coffee Co • Devil&apos;s Door
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
