import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SOFTWARE_PROJECTS } from "../data/software";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1];
const CLOSE_BUTTON_CLASS =
  "group flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/40 text-xl text-gray-300 backdrop-blur-md transition-all duration-700 ease-[cubic-bezier(.19,1,.22,1)] hover:scale-105 hover:bg-white/[0.12] hover:text-white sm:h-12 sm:w-12 sm:text-2xl";

export default function SoftwareProjects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeButtonRef = useRef(null);
  const modalOpen = Boolean(selectedProject);

  const closeModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  // Escape closes the modal, background scroll is locked, and focus moves to the close button.
  useEffect(() => {
    if (!modalOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") closeModal();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 350);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      clearTimeout(focusTimer);
    };
  }, [modalOpen, closeModal]);

  return (
    <section
      id="works"
      className="relative min-h-screen overflow-hidden bg-transparent px-6 py-28 md:px-12"
    >
      <motion.div
        animate={{
          scale: modalOpen ? 0.95 : 1,
          opacity: modalOpen ? 0.4 : 1,
          filter: modalOpen ? "blur(12px)" : "blur(0px)",
        }}
        transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        className="relative z-10 mx-auto max-w-screen-2xl px-4 sm:px-6 md:px-8"
      >
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="mb-12 grid grid-cols-1 items-end gap-6 border-b border-white/[0.04] pb-10 sm:mb-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12"
        >
          <div className="space-y-4">
            <div
              data-morph-item
              data-morph-kind="text"
              className="flex items-center gap-3"
            >
              <div className="h-px w-12 bg-white/20"></div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-accent">
                Projects
              </span>
            </div>

            <h2
              data-morph-item
              className="text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-white sm:text-5xl md:text-7xl"
            >
              Selected <br className="hidden sm:inline" />
              Projects.
            </h2>
          </div>

          <p
            data-morph-item
            className="max-w-xl text-sm font-medium leading-relaxed text-gray-400 sm:text-base md:text-lg lg:justify-self-end"
          >
            Things I&apos;ve designed, coded, and shipped — from a productivity
            PWA and a café ordering app to a C++ concrete estimator and a
            rage-platformer powered by hand-written data structures.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="flex flex-wrap justify-center gap-7">
          {SOFTWARE_PROJECTS.map((project, index) => (
            <motion.button
              key={project.id}
              type="button"
              data-morph-item
              data-morph-kind="surface"
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: index * 0.08, ease: EASE_OUT_EXPO }}
              aria-label={`Open ${project.title} case study`}
              className="group relative flex w-full flex-col overflow-hidden rounded-[2rem] border border-white/[0.07] bg-neutral-950/50 text-left backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(.19,1,.22,1)] hover:-translate-y-2 hover:border-accent/40 hover:shadow-[0_25px_70px] hover:shadow-accent/15 md:w-[calc(50%-0.875rem)] xl:w-[calc(33.333%-1.167rem)]"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.label}`}
                  width="1200"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/10 to-transparent"></div>

                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[11px] font-bold tracking-[2px] text-white backdrop-blur-md">
                  {project.number}
                </span>

                <span className="absolute right-4 top-4 rounded-full border border-accent/30 bg-black/55 px-3 py-1 text-[10px] font-bold uppercase tracking-[2px] text-accent backdrop-blur-md">
                  {project.label}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="mb-2 text-2xl font-black uppercase leading-tight tracking-[-0.02em] text-white">
                  {project.title}
                </h3>

                <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-400">
                  {project.cardDesc}
                </p>

                <div className="mb-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-300 transition-all duration-500 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                  <span className="text-xs font-black uppercase tracking-widest text-white">
                    View Case Study
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-sm text-accent transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-black">
                    →
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Project case study modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="software-project-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-[9999] overflow-hidden bg-black/85 backdrop-blur-3xl"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="style-scrollbar h-full w-full overflow-y-auto"
            >
              <div
                onClick={(event) => {
                  if (event.target === event.currentTarget) closeModal();
                }}
                className="flex min-h-full items-center justify-center p-4 sm:p-8 md:p-12"
              >
                <motion.div
                  initial={{ scale: 0.95, y: 28, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.97, y: 14, opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-modal-title"
                  onClick={(event) => event.stopPropagation()}
                  className="style-scrollbar max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] border border-white/[0.08] bg-neutral-950/90 shadow-[0_30px_120px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
                >
                  {/* Cover banner */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[2.2/1]">
                    <img
                      src={selectedProject.image}
                      alt={`${selectedProject.title} — ${selectedProject.label}`}
                      width="1200"
                      height="800"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/10 to-transparent"></div>

                    <button
                      ref={closeButtonRef}
                      type="button"
                      aria-label="Close project details"
                      onClick={closeModal}
                      className={`absolute right-4 top-4 z-10 sm:right-5 sm:top-5 ${CLOSE_BUTTON_CLASS}`}
                    >
                      <span className="transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:rotate-90">
                        ×
                      </span>
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-8 md:p-10">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="h-px w-8 bg-accent"></div>
                      <p className="text-[10px] font-bold uppercase tracking-[4px] text-accent sm:text-xs sm:tracking-[5px]">
                        {selectedProject.label}
                      </p>
                    </div>

                    <h3
                      id="project-modal-title"
                      className="mb-6 text-4xl font-black uppercase leading-[0.92] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl"
                    >
                      {selectedProject.title}
                    </h3>

                    <p className="mb-8 max-w-3xl text-sm leading-relaxed text-gray-300 sm:text-base md:text-lg">
                      {selectedProject.overview}
                    </p>

                    {/* Highlights */}
                    <div className="mb-9 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                      {selectedProject.highlights.map(([value, label]) => (
                        <div
                          key={label}
                          className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4 transition-colors duration-500 hover:border-accent/30"
                        >
                          <p className="mb-1 break-words text-xl font-black text-accent sm:text-2xl">
                            {value}
                          </p>
                          <p className="text-[10px] font-bold uppercase tracking-[2px] text-gray-400 sm:text-xs">
                            {label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Features + stack */}
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.25fr_0.75fr] md:gap-12">
                      <div>
                        <h4 className="mb-5 text-xs font-black uppercase tracking-[4px] text-accent">
                          What It Does
                        </h4>

                        <ul className="space-y-3.5">
                          {selectedProject.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex gap-3 text-sm leading-relaxed text-gray-300"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[10px] font-black text-accent"
                              >
                                ✓
                              </span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="mb-5 text-xs font-black uppercase tracking-[4px] text-accent">
                          Stack
                        </h4>

                        <div className="flex flex-wrap gap-2">
                          {selectedProject.stack.map((item) => (
                            <span
                              key={item}
                              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-bold text-gray-200"
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        <p className="mt-6 border-t border-white/[0.06] pt-5 text-xs font-semibold uppercase tracking-[2px] text-gray-400">
                          {selectedProject.note}
                        </p>

                        {(selectedProject.link || selectedProject.downloads?.length > 0) && (
                          <div className="mt-6 flex flex-wrap gap-3">
                            {selectedProject.link && (
                              <a
                                href={selectedProject.link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/link inline-flex items-center gap-2 rounded-full bg-accent-strong px-6 py-3 text-sm font-bold text-white shadow-[0_0_25px] shadow-accent/45 transition-all duration-300 hover:scale-105 hover:brightness-90"
                              >
                                {selectedProject.link.label}
                                <span
                                  aria-hidden="true"
                                  className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                                >
                                  ↗
                                </span>
                              </a>
                            )}

                            {selectedProject.downloads?.map((download) => (
                              <a
                                key={download.file}
                                href={download.file}
                                download={download.filename}
                                className="group/download inline-flex items-center gap-2 rounded-full bg-accent-strong px-6 py-3 text-sm font-bold text-white shadow-[0_0_25px] shadow-accent/45 transition-all duration-300 hover:scale-105 hover:brightness-90"
                              >
                                {download.label}
                                <span className="text-xs font-black text-white/80">
                                  {download.extension}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="transition-transform duration-300 group-hover/download:translate-y-0.5"
                                >
                                  ↓
                                </span>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-9 border-t border-white/[0.06] pt-6">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-gray-400 transition-colors hover:text-white sm:text-sm"
                      >
                        <span className="transition-transform duration-300 group-hover:-translate-x-1">
                          ←
                        </span>{" "}
                        Back to Projects
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
