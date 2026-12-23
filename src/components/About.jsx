import { motion } from "framer-motion";
import { STATS } from "../data/portfolio";

export default function About({ onNavigate }) {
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
            More Than <br />
            Just An Editor.
          </h2>

          <p
            data-morph-item
            className="max-w-3xl text-base leading-relaxed text-gray-400 md:text-xl"
          >
            I help creators, brands, and visual storytellers transform raw ideas
            into cinematic videos through clean editing, intentional pacing, and
            motion-driven visuals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[540px]"
          >
            <div className="absolute inset-0 rounded-full bg-accent/20 opacity-40 blur-[120px]"></div>

            <div
              data-morph-item
              data-morph-kind="surface"
              className="group relative overflow-hidden rounded-[2rem] border border-accent/15 bg-white/[0.03] transition-all duration-700 ease-out hover:border-accent hover:shadow-[0_0_60px] hover:shadow-accent/20"
            >
              <img
                src="/images/zeth-about.webp"
                alt="Stoiceth"
                width="1080"
                height="1620"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover brightness-[1.02] contrast-[1.05] grayscale-[5%] transition-all duration-700 ease-out group-hover:scale-[1.02] group-hover:brightness-[1.08] group-hover:grayscale-0"
              />

              <div className="accent-radial-soft pointer-events-none absolute inset-0 opacity-0 transition-all duration-700 group-hover:opacity-100"></div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>

              <div className="absolute bottom-0 left-0 right-0 p-7 transition-all duration-700 group-hover:-translate-y-1">
                <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-accent">
                  Stoiceth
                </p>

                <h3 className="text-2xl font-black leading-tight md:text-3xl">
                  Professional Video Editor
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  Video Editing • Motion Graphics • Pubmats
                </p>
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
              Hi, I'm <span className="text-accent">Zeth</span>.
            </h3>

            <div className="mb-10 space-y-5 text-base leading-relaxed text-gray-400 md:text-lg">
              <p data-morph-item>
                I’m Zeth Laurence Manalo, a freelance video editor and creative
                storyteller based in the Philippines. I specialize in transforming
                footage into engaging visual stories through rhythm, structure, and
                emotion.
              </p>

              <p data-morph-item>
                Since starting in 2020, I’ve continued to develop my skills in video
                editing, videography, and visual storytelling across different
                creative projects.
              </p>

              <p data-morph-item>
                I currently serve as the Productions Head of the CETSO Media Team,
                where I lead production efforts and contribute to creative
                direction, video editing, videography, and event documentation. I
                also directed, wrote, produced, and edited my short film{" "}
                <span className="font-semibold text-white">PAGLAHUTAY</span>, and I
                design pubmats and graphics that give events, campaigns, and
                announcements a clear visual voice.
              </p>
            </div>

            <div
              data-morph-item
              className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-3"
            >
              {STATS.map((item, index) => (
                <motion.div
                  key={index}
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
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-accent-strong px-8 py-4 font-bold text-white shadow-[0_0_25px] shadow-accent/45 transition-all duration-300 hover:scale-105 hover:brightness-90"
              >
                <span className="absolute inset-0 translate-x-[-120%] skew-x-12 bg-white/20 transition-transform duration-700 group-hover:translate-x-[120%]"></span>
                <span className="relative z-10">Download Resume</span>
                <span className="relative z-10 transition-transform duration-300 group-hover:translate-y-1">
                  ↓
                </span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-white/10 bg-white/[0.04] px-8 py-4 font-bold text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-accent/60 hover:bg-accent/10 hover:shadow-[0_0_30px] hover:shadow-accent/20"
              >
                <span className="absolute inset-0 translate-x-[-120%] skew-x-12 bg-white/10 transition-transform duration-700 group-hover:translate-x-[120%]"></span>
                <span className="relative z-10">Let's Work Together</span>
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
