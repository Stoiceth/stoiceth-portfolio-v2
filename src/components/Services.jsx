import { motion } from "framer-motion";
import { SERVICES, TOOLS } from "../data/portfolio";

export default function Services() {
  const marqueeTools = [...TOOLS, ...TOOLS, ...TOOLS];

  return (
    <section
      id="services"
      className="relative min-h-screen overflow-hidden bg-transparent px-6 py-28 md:px-12"
    >
      <div className="relative z-10 mx-auto max-w-screen-2xl">
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16 max-w-5xl"
        >
          <div
            data-morph-item
            data-morph-kind="text"
            className="mb-8 flex items-center gap-4"
          >
            <div className="h-px w-16 bg-white/10"></div>
            <span className="text-s font-bold uppercase tracking-[6px] text-accent">
              Services
            </span>
          </div>

          <h2
            data-morph-item
            className="mb-8 text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] md:text-7xl"
          >
            Creative Services <br />
            Built For Impact.
          </h2>

          <p
            data-morph-item
            className="max-w-3xl text-base leading-relaxed text-gray-400 md:text-xl"
          >
            Focused creative services built for creators, brands, and storytellers —
            from cinematic edits and motion graphics to scroll-stopping pubmats.
          </p>
        </motion.div>

        <div className="mb-12 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.number}
              data-morph-item
              data-morph-kind="surface"
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: "easeOut" }}
              className="group relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 transition-all duration-700 hover:-translate-y-2 hover:border-accent/50 hover:bg-white/[0.055] hover:shadow-[0_0_50px] hover:shadow-accent/15 md:p-9"
            >
              <span
                aria-hidden="true"
                className="absolute right-6 top-4 select-none text-[8rem] font-black leading-none text-white/[0.025]"
              >
                {service.number}
              </span>

              <div className="absolute right-[-120px] top-[-120px] h-[260px] w-[260px] rounded-full bg-accent/20 opacity-0 blur-[90px] transition-all duration-700 group-hover:opacity-100"></div>

              <div className="relative z-10 flex flex-1 flex-col justify-between">
                <div>
                  <p className="mb-10 text-sm font-bold tracking-[5px] text-accent">
                    {service.number}
                  </p>

                  <h3 className="mb-5 text-3xl font-black uppercase tracking-[-0.03em] xl:text-[1.7rem]">
                    {service.title}
                  </h3>

                  <div className="mb-6 h-[2px] w-12 bg-accent transition-all duration-500 group-hover:w-24"></div>

                  <p className="leading-relaxed text-gray-400">{service.desc}</p>
                </div>

                <div className="mt-10 space-y-3">
                  <p className="mb-4 text-[10px] uppercase tracking-[4px] text-gray-400">
                    Capabilities
                  </p>

                  {service.points.map((point, pointIndex) => (
                    <p
                      key={pointIndex}
                      className="flex items-center gap-3 text-sm text-gray-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent"></span>
                      {point}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          data-morph-item
          data-morph-kind="surface"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative overflow-hidden border-y border-white/10 py-8"
        >
          <div className="mb-6 flex items-center justify-between gap-6">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[5px] text-accent">
                Tools I Use
              </p>

              <h3 className="text-2xl font-black md:text-3xl">
                Professional Creative Stack
              </h3>
            </div>

            <p className="hidden max-w-md text-right text-sm text-gray-400 md:block">
              Software that powers every project from editing and motion graphics to
              pubmat layouts.
            </p>
          </div>

          <div className="relative overflow-hidden">
            <div className="flex w-max animate-[toolMarquee_42s_linear_infinite] gap-4">
              {marqueeTools.map((tool, index) => (
                <div
                  key={index}
                  aria-hidden={index >= TOOLS.length ? "true" : undefined}
                  className="group flex min-w-[150px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5 transition-all duration-500 hover:bg-white/[0.06]"
                >
                  <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                    <img
                      src={tool[1]}
                      alt={tool[0]}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                    />
                  </div>

                  <h4 className="whitespace-nowrap text-center text-sm font-bold text-white">
                    {tool[0]}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
