import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FEATURED_WORKS,
  PUBMATS,
  QUICK_LINK_GROUPS,
  WORK_CATEGORIES,
} from "../data/portfolio";
import LazyVideo from "./ui/LazyVideo";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1];
const CLOSE_BUTTON_CLASS =
  "group flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-xl text-gray-400 transition-all duration-700 ease-[cubic-bezier(.19,1,.22,1)] hover:scale-105 hover:bg-white/[0.08] hover:text-white sm:h-14 sm:w-14 sm:text-3xl";

export default function Works() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedPubmat, setSelectedPubmat] = useState(null);
  const closeButtonRef = useRef(null);

  const category = selectedCategory ? WORK_CATEGORIES[selectedCategory] : null;
  const isOpen = Boolean(selectedCategory && category);
  const modalOpen = isOpen || Boolean(selectedPubmat);

  const closeModal = useCallback(() => {
    setSelectedCategory(null);
    setSelectedProject(null);
    setSelectedPubmat(null);
  }, []);

  const openCategory = (id, project = null) => {
    setSelectedCategory(id);
    setSelectedProject(project);
  };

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
      {/* Main content — blurs into the background while a category modal is open */}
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
          className="mb-12 grid grid-cols-1 items-end gap-6 border-b border-white/[0.04] pb-10 sm:mb-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12"
        >
          <div className="space-y-4">
            <div
              data-morph-item
              data-morph-kind="text"
              className="flex items-center gap-3"
            >
              <div className="h-px w-12 bg-white/20"></div>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-accent">
                Works
              </span>
            </div>

            <h2
              data-morph-item
              className="text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-white sm:text-5xl md:text-7xl"
            >
              Featured <br className="hidden sm:inline" />
              Works.
            </h2>
          </div>

          <p
            data-morph-item
            className="max-w-xl text-sm font-medium leading-relaxed text-gray-400 sm:text-base md:text-lg lg:justify-self-end"
          >
            A curated collection of storytelling-focused edits, short-form content,
            motion graphics, and publication materials engineered to help creators
            and brands stand out in digital dimensions.
          </p>
        </motion.div>

        {/* Main collection grid */}
        <div className="mb-16 grid grid-cols-1 gap-6 sm:mb-24 sm:gap-8 lg:grid-cols-[1.2fr_0.9fr_0.9fr]">
          {FEATURED_WORKS.map((work, index) => (
            <motion.div
              key={work.title}
              data-morph-item
              data-morph-kind="surface"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, delay: index * 0.08, ease: EASE_OUT_EXPO }}
              onClick={() => {
                if (work.type === "modal") openCategory(work.id);
              }}
              className={`group relative flex min-h-[480px] flex-col justify-end overflow-hidden rounded-[2rem] border border-white/[0.05] bg-neutral-950/40 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(.19,1,.22,1)] hover:border-accent/30 hover:shadow-[0_20px_60px] hover:shadow-accent/15 sm:min-h-[520px] ${
                index === 0 ? "lg:min-h-[600px]" : "lg:min-h-[520px]"
              } ${work.type === "modal" ? "cursor-pointer" : ""}`}
            >
              <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
                <img
                  src={work.image}
                  alt={work.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-50 brightness-[0.7] contrast-[1.05] transition-all duration-1000 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.05] group-hover:opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent transition-all duration-700 group-hover:via-neutral-950/20"></div>
              </div>

              <div className="pointer-events-none relative z-10 flex w-full transform flex-col items-start p-6 transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:translate-y-[-4px] sm:p-8 md:p-10">
                <p className="mb-3 text-[10px] font-black uppercase tracking-[4px] text-accent sm:text-xs">
                  {work.label}
                </p>

                <h3 className="mb-3 text-2xl font-black uppercase leading-tight tracking-tight text-white sm:text-3xl">
                  {work.title}
                </h3>

                <p className="mb-5 max-w-md text-xs font-medium leading-relaxed text-gray-400 sm:text-sm">
                  {work.desc}
                </p>

                <div className="mb-6 flex flex-wrap gap-1.5">
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-300 transition-all duration-500 group-hover:border-accent/50 group-hover:bg-accent/10 group-hover:text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pointer-events-auto w-full border-t border-white/[0.06] pt-4">
                  {work.type === "collection" ? (
                    <a
                      href={work.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="group/btn inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white"
                    >
                      Explore Work
                      <span className="text-sm transition-transform duration-300 group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1">
                        ↗
                      </span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="group/btn inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white"
                    >
                      View Projects
                      <span className="text-sm transition-transform duration-300 group-hover/btn:translate-x-1.5">
                        →
                      </span>
                    </button>
                  )}
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 rounded-[2rem] border-[2px] border-transparent opacity-40 transition-colors duration-700 group-hover:border-accent"></div>
            </motion.div>
          ))}
        </div>

        {/* Quick links grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
          {QUICK_LINK_GROUPS.map((group) => {
            const items = WORK_CATEGORIES[group.id].items.slice(0, 3);

            return (
              <motion.div
                key={group.id}
                data-morph-item
                data-morph-kind="surface"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
                className="group/container relative rounded-[2rem] border border-white/[0.04] bg-gradient-to-b from-white/[0.01] to-transparent p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.06] sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between border-b border-white/[0.04] pb-4 sm:mb-8">
                  <h3 className="text-base font-black uppercase tracking-tight text-white sm:text-lg">
                    {group.title}
                  </h3>

                  <button
                    type="button"
                    onClick={() => openCategory(group.id)}
                    className="text-xs font-bold uppercase tracking-widest text-gray-400 transition-colors hover:text-accent"
                  >
                    View All +
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
                  {items.map((project) => (
                    <button
                      key={project.number}
                      type="button"
                      onClick={() => openCategory(group.id, project)}
                      className="group flex flex-row items-center gap-4 text-left sm:flex-col sm:items-start sm:gap-0"
                    >
                      <div className="relative aspect-[9/16] w-20 flex-shrink-0 overflow-hidden rounded-xl border border-white/10 bg-neutral-950 transition-all duration-500 group-hover:border-accent/50 sm:w-full">
                        <LazyVideo
                          src={project.video}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="h-full w-full object-cover opacity-40 transition-all duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.05] group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent"></div>
                      </div>

                      <div className="mt-0 min-w-0 flex-1 sm:mt-4">
                        <p className="mb-1 text-[9px] font-black tracking-[2px] text-accent">
                          {project.number}
                        </p>

                        <h4 className="mb-0.5 truncate text-xs font-black uppercase text-white transition-colors duration-300 group-hover:text-accent sm:text-sm">
                          {project.title}
                        </h4>

                        <p className="truncate text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                          {project.type}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Publication materials */}
        <div className="mt-24 sm:mt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
            className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end sm:gap-8"
          >
            <div>
              <div
                data-morph-item
                data-morph-kind="text"
                className="mb-4 flex items-center gap-3"
              >
                <div className="h-px w-12 bg-white/20"></div>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-accent">
                  Pubmats &amp; Graphics
                </span>
              </div>
              <h3
                data-morph-item
                className="text-3xl font-black uppercase leading-[0.95] tracking-[-0.03em] text-white sm:text-4xl md:text-5xl"
              >
                Publication <br className="hidden sm:inline" />
                Materials.
              </h3>
            </div>
            <p
              data-morph-item
              className="max-w-md text-sm leading-relaxed text-gray-400 sm:text-base"
            >
              Posters, event pubmats, and campaign visuals — concept pieces designed
              to stop the scroll and land the message at a glance.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {PUBMATS.map((poster, index) => (
              <motion.button
                key={poster.id}
                type="button"
                data-morph-item
                data-morph-kind="surface"
                onClick={() => setSelectedPubmat(poster)}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: index * 0.07, ease: EASE_OUT_EXPO }}
                aria-label={`Open ${poster.title} poster preview`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-neutral-950/70 text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_20px_60px] hover:shadow-accent/15 sm:rounded-[1.75rem]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={poster.image}
                    alt={`${poster.title} — ${poster.type}`}
                    width="1080"
                    height="1350"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15"></div>

                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] font-black tracking-[2px] text-white backdrop-blur-md sm:left-4 sm:top-4">
                    {poster.number}
                  </span>

                  <span className="absolute right-3 top-3 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full bg-accent-strong text-sm font-black text-white opacity-0 shadow-[0_0_20px] shadow-accent/50 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:right-4 sm:top-4">
                    ↗
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="mb-1.5 text-[9px] font-black uppercase tracking-[2.5px] text-accent sm:text-[10px] sm:tracking-[3px]">
                    {poster.type}
                  </p>
                  <h4 className="mb-1.5 text-sm font-black uppercase leading-tight text-white sm:text-base">
                    {poster.title}
                  </h4>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 sm:text-[11px]">
                    {poster.style}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Immersive project modal */}
      <AnimatePresence>
        {isOpen && category && (
          <motion.div
            key="works-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-black/80 backdrop-blur-3xl"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(event) => {
                if (event.target === event.currentTarget) closeModal();
              }}
              className="style-scrollbar h-full w-full overflow-y-auto scroll-smooth"
            >
              <motion.div
                initial={{ scale: 0.96, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.97, y: 15, opacity: 0 }}
                transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
                role="dialog"
                aria-modal="true"
                aria-labelledby="works-modal-title"
                onClick={(event) => event.stopPropagation()}
                className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-8 sm:py-12 md:px-12 md:py-16"
              >
                {/* Header */}
                <div className="mb-8 flex items-start justify-between gap-4 sm:mb-12 sm:gap-6">
                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="group mb-4 flex items-center gap-2 whitespace-nowrap text-xs font-bold text-gray-400 transition-all hover:text-white sm:mb-8 sm:gap-3 sm:text-sm"
                    >
                      <span className="transition-transform duration-300 group-hover:-translate-x-1">
                        ←
                      </span>{" "}
                      Back to Works
                    </button>

                    <div className="mb-2 flex items-center gap-2 sm:mb-4 sm:gap-4">
                      <div className="h-px w-8 bg-white/10 sm:w-16"></div>
                      <p className="truncate text-[10px] font-bold uppercase tracking-[4px] text-accent sm:text-xs sm:tracking-[6px]">
                        {category.label}
                      </p>
                    </div>

                    <h3
                      id="works-modal-title"
                      className="break-words text-3xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl md:text-7xl"
                    >
                      {category.heading}
                    </h3>
                  </div>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    aria-label="Close projects"
                    onClick={closeModal}
                    className="group flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-xl text-gray-400 transition-all duration-700 ease-[cubic-bezier(.19,1,.22,1)] hover:scale-105 hover:bg-white/[0.08] hover:text-white sm:h-14 sm:w-14 sm:text-3xl"
                  >
                    <span className="transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:rotate-90">
                      ×
                    </span>
                  </button>
                </div>

                {/* Preview + project list */}
                <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                  <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 shadow-[0_25px_100px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:rounded-[2.5rem] sm:p-4 md:p-6 lg:sticky lg:top-6">
                    <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-black sm:min-h-[380px] sm:rounded-[2rem] md:min-h-[520px] lg:min-h-[580px] xl:min-h-[640px]">
                      <AnimatePresence mode="wait">
                        {selectedProject ? (
                          <motion.video
                            key={selectedProject.video + selectedProject.title}
                            initial={{ opacity: 0, filter: "blur(8px)" }}
                            animate={{ opacity: 1, filter: "blur(0px)" }}
                            exit={{ opacity: 0, filter: "blur(4px)" }}
                            transition={{ duration: 0.4 }}
                            src={selectedProject.video}
                            controls
                            autoPlay
                            playsInline
                            aria-label={`${selectedProject.title} preview`}
                            className="z-10 h-auto max-h-[50vh] w-auto max-w-full object-contain lg:max-h-[75vh]"
                          />
                        ) : (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="px-4 text-center sm:px-6"
                          >
                            <p className="mb-2 text-[10px] font-bold uppercase tracking-[4px] text-accent sm:mb-4 sm:text-xs sm:tracking-[5px]">
                              Select a project
                            </p>
                            <h4 className="mb-2 text-xl font-black text-white sm:mb-4 sm:text-3xl md:text-5xl">
                              Preview Area
                            </h4>
                            <p className="mx-auto max-w-sm text-xs leading-relaxed text-gray-400 sm:text-sm">
                              Choose any project from the gallery to preview it here.
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-1 xl:grid-cols-2">
                    {category.items.map((project, index) => {
                      const isSelected = selectedProject?.title === project.title;

                      return (
                        <motion.button
                          key={project.title}
                          initial={{ opacity: 0, y: 30, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 15, scale: 0.97 }}
                          transition={{
                            duration: 0.75,
                            delay: 0.25 + index * 0.04,
                            ease: EASE_OUT_EXPO,
                          }}
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-pressed={isSelected}
                          className={`group overflow-hidden rounded-2xl border bg-white/[0.015] text-left shadow-xl transition-all duration-700 ease-[cubic-bezier(.19,1,.22,1)] hover:bg-white/[0.04] sm:rounded-[1.7rem] sm:hover:-translate-y-1.5 ${
                            isSelected
                              ? "border-accent bg-white/[0.03] shadow-[0_0_40px_rgba(255,255,255,0.03)]"
                              : "border-white/5 hover:border-white/15"
                          }`}
                        >
                          <div className="relative h-36 overflow-hidden bg-neutral-950 sm:h-44 md:h-52">
                            <LazyVideo
                              src={project.video}
                              autoPlay
                              muted
                              loop
                              playsInline
                              className="h-full w-full object-cover opacity-60 transition-all duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.04] group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>
                            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent transition-all duration-700 ease-[cubic-bezier(.19,1,.22,1)] group-hover:w-full"></div>
                          </div>

                          <div className="bg-black/20 p-4 sm:p-6">
                            <p className="mb-1.5 text-[9px] font-bold tracking-[3px] text-accent sm:mb-3 sm:text-[10px] sm:tracking-[4px]">
                              {project.number}
                            </p>
                            <h4 className="mb-1 truncate text-base font-black tracking-tight text-white sm:mb-2 sm:text-lg">
                              {project.title}
                            </h4>
                            <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-gray-400 sm:text-xs">
                              {project.type}
                            </p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Publication material lightbox */}
      <AnimatePresence>
        {selectedPubmat && (
          <motion.div
            key="pubmat-modal"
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
                  aria-labelledby="pubmat-modal-title"
                  onClick={(event) => event.stopPropagation()}
                  className="grid w-full max-w-5xl grid-cols-1 items-center gap-6 rounded-[2rem] border border-white/[0.08] bg-neutral-950/85 p-4 shadow-[0_30px_120px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:p-6 md:grid-cols-[0.85fr_1.15fr] md:gap-10 md:p-8"
                >
                  <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/10 shadow-2xl md:max-w-none">
                    <img
                      src={selectedPubmat.image}
                      alt={`${selectedPubmat.title} — ${selectedPubmat.type}`}
                      width="1080"
                      height="1350"
                      className="h-auto w-full object-cover"
                    />
                  </div>

                  <div>
                    <div className="mb-6 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="group flex items-center gap-2 text-xs font-bold text-gray-400 transition-colors hover:text-white sm:text-sm"
                      >
                        <span className="transition-transform duration-300 group-hover:-translate-x-1">
                          ←
                        </span>{" "}
                        Back to Works
                      </button>

                      <button
                        ref={closeButtonRef}
                        type="button"
                        aria-label="Close poster preview"
                        onClick={closeModal}
                        className={CLOSE_BUTTON_CLASS}
                      >
                        <span className="transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-hover:rotate-90">
                          ×
                        </span>
                      </button>
                    </div>

                    <div className="mb-3 flex items-center gap-3">
                      <div className="h-px w-8 bg-white/15"></div>
                      <p className="text-[10px] font-bold uppercase tracking-[4px] text-accent sm:text-xs sm:tracking-[5px]">
                        {selectedPubmat.type}
                      </p>
                    </div>

                    <h3
                      id="pubmat-modal-title"
                      className="mb-4 text-4xl font-black uppercase leading-[0.92] tracking-[-0.04em] text-white sm:text-5xl"
                    >
                      {selectedPubmat.title}
                    </h3>

                    <p className="mb-6 text-sm leading-relaxed text-gray-400 sm:text-base">
                      {selectedPubmat.desc}
                    </p>

                    <div className="mb-6 flex flex-wrap gap-2">
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[2px] text-gray-200">
                        Pubmat {selectedPubmat.number} / {PUBMATS.length}
                      </span>
                      <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[2px] text-accent">
                        {selectedPubmat.style}
                      </span>
                    </div>

                    <p className="border-t border-white/[0.06] pt-5 text-xs leading-relaxed text-gray-400">
                      Concept publication material — available for events, campaigns,
                      and creative collaborations.
                    </p>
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
