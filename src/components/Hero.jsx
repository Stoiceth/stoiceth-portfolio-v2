import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function Hero({ ready, onNavigate }) {
  const prefersReducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const reveal = (hidden, shown, delay) => ({
    initial: false,
    animate: ready ? shown : hidden,
    transition: {
      duration: 0.65,
      delay: ready ? delay : 0,
      ease: "easeOut",
    },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 md:pt-28 lg:pt-20"
    >
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-screen-2xl flex-col items-center justify-start gap-8 px-6 md:px-12 lg:flex-row lg:justify-between lg:gap-4">
        {/* LEFT CONTENT */}
        <div className="relative w-full pt-8 md:pt-0 lg:w-[55%]">
          <div className="absolute left-[-160px] top-[-160px] h-[560px] w-[560px] rounded-full bg-accent/25 opacity-40 blur-[160px]"></div>

          <motion.div
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
            transition={{ duration: 0.9, delay: ready ? 0.05 : 0, ease: "easeOut" }}
            className="relative z-10"
          >
            <p
              data-morph-item
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-accent/20 bg-white/[0.03] px-4 py-2 text-[11px] font-bold uppercase tracking-[4px] text-accent backdrop-blur-md md:text-xs"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent"></span>
              Available for freelance projects
            </p>

            <h1
              data-morph-item
              className="relative z-10 w-full font-black uppercase leading-[0.9] tracking-[-0.06em] lg:w-[930px]"
            >
              <span className="block text-[2.7rem] text-white sm:text-[4.8rem] lg:text-[6.4rem] xl:text-[7.2rem]">
                {"Crafting".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    {...reveal(
                      {
                        opacity: 0,
                        y: 35,
                        rotate: index % 2 === 0 ? -5 : 5,
                      },
                      { opacity: 1, y: 0, rotate: 0 },
                      0.15 + index * 0.035
                    )}
                    className={`inline-block transition-all duration-300 hover-accent-glow hover:-translate-y-2 hover:scale-110 hover:text-accent ${
                      char === " " ? "w-[0.35em]" : ""
                    }`}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>

              <span
                className="block text-[2.7rem] text-accent sm:text-[4.8rem] lg:text-[6.4rem] xl:text-[7.2rem]"
                style={{
                  textShadow: `
                    1px 1px 0 rgba(255,255,255,0.85),
                    2px 2px 0 rgba(0,0,0,0.35),
                    4px 4px 18px rgba(0,0,0,0.65)
                  `,
                }}
              >
                {"Visual Stories".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    {...reveal(
                      {
                        opacity: 0,
                        y: index % 3 === 0 ? 45 : 25,
                        x: index % 2 === 0 ? -10 : 10,
                        rotate: index % 2 === 0 ? -7 : 7,
                      },
                      { opacity: 1, y: 0, x: 0, rotate: 0 },
                      0.4 + index * 0.03
                    )}
                    className={`inline-block transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:text-white hover:drop-shadow-[0_0_16px_rgba(255,255,255,0.75)] ${
                      char === " " ? "w-[0.35em]" : ""
                    }`}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              data-morph-item
              initial={false}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
              transition={{ duration: 0.8, delay: ready ? 0.65 : 0, ease: "easeOut" }}
              className="mt-8 max-w-2xl text-base leading-relaxed text-gray-300 md:text-xl"
            >
              Professional video editor and creative storyteller specializing in video
              editing, motion graphics, and pubmats for creators, brands, and events.
            </motion.p>

            <motion.div
              data-morph-item
              initial={false}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
              transition={{ duration: 0.8, delay: ready ? 0.8 : 0, ease: "easeOut" }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-5"
            >
              <button
                type="button"
                onClick={() => onNavigate("works")}
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-accent-strong px-8 py-4 font-bold text-white shadow-[0_0_25px] shadow-accent/45 transition-all duration-300 hover:scale-105 hover:brightness-90 md:px-10 md:py-5"
              >
                <span className="absolute inset-0 translate-x-[-120%] skew-x-12 bg-white/20 transition-transform duration-700 group-hover:translate-x-[120%]"></span>
                <span className="relative z-10">View Portfolio</span>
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
                <span className="relative z-10">Start a Project</span>
                <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={false}
          animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 40 }}
          transition={{ duration: 0.9, delay: ready ? 0.35 : 0, ease: "easeOut" }}
          className="relative -mt-4 flex w-full justify-center pb-24 sm:pb-0 lg:-ml-32 lg:mt-0 lg:w-[45%] xl:-ml-44"
          onMouseEnter={() => setSpotlight((prev) => ({ ...prev, active: true }))}
          onMouseLeave={() => {
            setSpotlight((prev) => ({ ...prev, active: false }));
            setParallax({ x: 0, y: 0 });
          }}
          onMouseMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            setSpotlight({
              x: ((event.clientX - rect.left) / rect.width) * 100,
              y: ((event.clientY - rect.top) / rect.height) * 100,
              active: true,
            });

            if (prefersReducedMotion) return;

            setParallax({
              x: (event.clientX - rect.left) / rect.width - 0.5,
              y: (event.clientY - rect.top) / rect.height - 0.5,
            });
          }}
        >
          <div
            data-morph-item
            data-morph-kind="surface"
            className="relative"
            style={{
              transform: `translate(${parallax.x * -18}px, ${parallax.y * -14}px)`,
              transition: "transform 250ms ease-out",
            }}
          >
            <div className="absolute left-1/2 top-[52%] h-[58%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-[85px]"></div>

            <div className="absolute bottom-[-4%] left-1/2 h-[16%] w-[68%] -translate-x-1/2 rounded-full bg-black/70 blur-[35px]"></div>

            <img
              src="/images/zeth-hero.webp"
              alt="Stoiceth"
              width="640"
              height="584"
              fetchPriority="high"
              className="relative z-30 w-[230px] animate-[float_6s_ease-in-out_infinite] object-contain brightness-[0.28] contrast-[1.06] saturate-[0.95] drop-shadow-[0_40px_55px_rgba(0,0,0,0.5)] sm:w-[320px] md:w-[400px] lg:w-[510px] xl:w-[640px]"
            />

            <img
              src="/images/zeth-hero.webp"
              alt=""
              aria-hidden="true"
              width="640"
              height="584"
              className="pointer-events-none absolute inset-0 z-40 w-[230px] animate-[float_6s_ease-in-out_infinite] object-contain sm:w-[320px] md:w-[400px] lg:w-[510px] xl:w-[640px]"
              style={{
                WebkitMaskImage: spotlight.active
                  ? `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, black 0%, black 26%, rgba(0,0,0,0.55) 42%, transparent 65%)`
                  : "radial-gradient(circle at 50% 50%, transparent 0%, transparent 100%)",
                maskImage: spotlight.active
                  ? `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, black 0%, black 18%, rgba(0,0,0,0.6) 32%, transparent 50%)`
                  : "radial-gradient(circle at 50% 50%, transparent 0%, transparent 100%)",
                filter: "brightness(1.28) contrast(1.05) saturate(1.05)",
                transition:
                  "mask-image 120ms ease-out, -webkit-mask-image 120ms ease-out, opacity 250ms ease-out",
                opacity: spotlight.active ? 1 : 0,
              }}
            />

            <div className="absolute bottom-[-48px] left-1/2 z-50 w-[calc(100vw-3rem)] max-w-[360px] -translate-x-1/2 rounded-3xl border border-white/10 bg-black/55 px-5 py-4 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:-bottom-6 sm:w-[460px] sm:max-w-none md:w-[520px]">
              <p className="mb-1 text-[10px] uppercase tracking-[3px] text-gray-400">
                Specialized in
              </p>
              <p className="text-xs font-bold text-white sm:whitespace-nowrap sm:text-sm md:text-base">
                Video Editing • Motion Graphics • Pubmats
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
