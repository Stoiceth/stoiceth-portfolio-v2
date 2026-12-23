import { motion } from "framer-motion";
import { SOFTWARE_STATS } from "../data/software";

const TERMINAL_LINES = [
  { command: "whoami", output: "Zeth Laurence Manalo", outputClass: "text-white" },
  { command: "cat role.txt", output: "Software Developer · BSCpE", outputClass: "text-gray-300" },
  { command: "ls stack/", output: "C#  C++  Java  Python  React", outputClass: "text-accent" },
  {
    command: "./currently",
    output: "My Peace, JZ Coffee Co & Devil's Door",
    outputClass: "text-gray-300",
  },
  {
    command: "echo $MISSION",
    output: '"Make software feel effortless."',
    outputClass: "text-gray-300",
  },
];

export default function SoftwareAbout({ onNavigate }) {
  return (
    <section
      id="about"
      className="relative min-h-screen overflow-hidden bg-transparent px-6 py-28 md:px-12"
    >
      <div className="relative z-10 mx-auto max-w-screen-2xl">
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20 max-w-5xl"
        >
          <div
            data-morph-item
            data-morph-kind="text"
            className="mb-8 flex items-center gap-4"
          >
            <div className="h-px w-16 bg-white/10"></div>
            <span className="text-s font-bold uppercase tracking-[6px] text-accent">
              About
            </span>
          </div>

          <h2
            data-morph-item
            className="mb-8 text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] md:text-7xl"
          >
            Engineering <br />
            With Purpose.
          </h2>

          <p
            data-morph-item
            className="max-w-3xl text-base leading-relaxed text-gray-400 md:text-xl"
          >
            I turn ideas into working software — from data structures and databases
            to polished, accessible interfaces that feel effortless to use.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* Terminal profile card */}
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[580px]"
          >
            <div className="absolute inset-0 rounded-full bg-accent/20 opacity-40 blur-[120px]"></div>

            <motion.div
              initial={{ opacity: 0, y: -14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
              className="absolute -top-5 right-4 z-20 hidden animate-[float_6s_ease-in-out_infinite] items-center gap-2 rounded-full border border-white/10 bg-black/70 px-4 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:flex"
            >
              <span className="h-2 w-2 rounded-full bg-accent"></span>
              <span className="text-[11px] font-bold uppercase tracking-[2px] text-white">
                BS Computer Engineering
              </span>
            </motion.div>

            <div
              data-morph-item
              data-morph-kind="surface"
              className="group relative overflow-hidden rounded-[1.75rem] border border-accent/15 bg-[#070c17]/95 shadow-[0_30px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-700 ease-out hover:border-accent/50 hover:shadow-[0_0_60px] hover:shadow-accent/20"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]"></span>
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]"></span>
                  <span className="h-3 w-3 rounded-full bg-[#28c840]"></span>
                </div>

                <span className="truncate font-mono text-[11px] text-gray-400">
                  zeth@stoiceth: ~/profile
                </span>

                <span className="font-mono text-[10px] uppercase tracking-[2px] text-accent">
                  zsh
                </span>
              </div>

              <div className="space-y-5 p-5 font-mono text-[12px] leading-relaxed sm:p-7 sm:text-[13.5px]">
                {TERMINAL_LINES.map((line, index) => (
                  <motion.div
                    key={line.command}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: 0.2 + index * 0.12, ease: "easeOut" }}
                  >
                    <p className="flex items-start gap-2">
                      <span aria-hidden="true" className="select-none text-accent">
                        $
                      </span>
                      <span className="text-white">{line.command}</span>
                    </p>
                    <p className={`pl-4 ${line.outputClass}`}>{line.output}</p>
                  </motion.div>
                ))}

                <p className="flex items-center gap-2 pt-1">
                  <span aria-hidden="true" className="select-none text-accent">
                    $
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-4 w-2 animate-pulse bg-accent"
                  ></span>
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-white/[0.02] px-5 py-3 text-[10px] font-bold uppercase tracking-[2px] text-gray-400">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                  Available for work
                </span>
                <span>UTF-8 · main</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p
              data-morph-item
              className="mb-4 text-sm font-bold uppercase tracking-[5px] text-accent"
            >
              Who I Am
            </p>

            <h3
              data-morph-item
              className="mb-7 text-3xl font-black leading-tight md:text-5xl"
            >
              Hi, I&apos;m <span className="text-accent">Zeth</span>.
            </h3>

            <div className="mb-10 space-y-5 text-base leading-relaxed text-gray-400 md:text-lg">
              <p data-morph-item>
                I&apos;m Zeth Laurence Manalo, a Computer Engineering student and
                software developer based in the Philippines. I enjoy turning ideas
                into working products — from small utilities to full web apps and
                games.
              </p>

              <p data-morph-item>
                My foundation is in data structures, algorithms, and systems,
                built with C#, C++, Java, and Python — including object-oriented
                programming in C# and C++ — but I care just as much about the
                experience: clear interfaces, smooth motion, and code that&apos;s
                easy to maintain.
              </p>

              <p data-morph-item>
                Whether it&apos;s a productivity PWA like{" "}
                <span className="font-semibold text-white">My Peace</span>, a
                café ordering app like{" "}
                <span className="font-semibold text-white">JZ Coffee Co</span>, a
                C++ console tool like{" "}
                <span className="font-semibold text-white">Concrete Estimator</span>,
                a rage-platformer like{" "}
                <span className="font-semibold text-white">Devil&apos;s Door</span>,
                or this very portfolio, I like building things end-to-end — design,
                logic, data, and deployment.
              </p>
            </div>

            <div
              data-morph-item
              className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4"
            >
              {SOFTWARE_STATS.map((item, index) => (
                <motion.div
                  key={item[1]}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.06]"
                >
                  <h4 className="mb-1 text-lg font-black text-accent md:text-xl">
                    {item[0]}
                  </h4>
                  <p className="text-xs uppercase tracking-[2px] text-gray-400 md:text-sm">
                    {item[1]}
                  </p>
                </motion.div>
              ))}
            </div>

            <div
              data-morph-item
              data-morph-kind="action"
              className="flex flex-wrap gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigate("works")}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent-strong px-8 py-4 font-bold text-white shadow-[0_0_25px] shadow-accent/45 transition-all duration-300 hover:scale-105 hover:brightness-90"
              >
                <span className="absolute inset-0 translate-x-[-120%] skew-x-12 bg-white/20 transition-transform duration-700 group-hover:translate-x-[120%]"></span>
                <span className="relative z-10">View Projects</span>
                <span className="relative z-10 transition-transform duration-300 group-hover:translate-y-1">
                  ↓
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/10 bg-white/[0.04] px-8 py-4 font-bold text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-accent/60 hover:bg-accent/10 hover:shadow-[0_0_30px] hover:shadow-accent/20"
              >
                <span className="absolute inset-0 translate-x-[-120%] skew-x-12 bg-white/10 transition-transform duration-700 group-hover:translate-x-[120%]"></span>
                <span className="relative z-10">Let&apos;s Work Together</span>
                <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
