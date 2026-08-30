import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import data from "../../data/portfolio.json";

const EASE = [0.76, 0, 0.24, 1];

function ProjectDrawer({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const hasUrl = project?.url && project.url.trim() !== "";

  return createPortal(
    <AnimatePresence>
      {project && (
        <div key={project.id}>
          <motion.div
            className="fixed inset-0 z-[100] bg-black/20 dark:bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed z-[101] top-0 right-0 h-full w-full tablet:w-[440px] laptop:w-[480px] bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white border-l border-neutral-200 dark:border-neutral-800 overflow-y-auto"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {/* Image */}
            {project.imageSrc && (
              <div className="w-full h-52 tablet:h-60 overflow-hidden bg-neutral-200 dark:bg-neutral-800 flex-shrink-0">
                <img
                  src={project.imageSrc}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-8 laptop:p-10">
              <button
                onClick={onClose}
                className="mb-6 opacity-30 hover:opacity-100 transition-opacity duration-200"
                aria-label="Close"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              <h2 className="text-2xl laptop:text-3xl font-black uppercase tracking-tight leading-tight mb-6">
                {project.title}
              </h2>

              <p className="text-sm leading-relaxed opacity-60 mb-10">
                {project.description}
              </p>

              {hasUrl && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-900 dark:border-white text-sm font-bold uppercase tracking-widest hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-neutral-900 transition-colors duration-200"
                >
                  View Project
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function GridCard({ project, index, isVisible, onSelect }) {
  return (
    <motion.button
      className="rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 text-left w-full bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white active:scale-95 transition-transform duration-150"
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: EASE }}
    >
      <div className="aspect-[4/3] overflow-hidden bg-neutral-200 dark:bg-neutral-800">
        {project.imageSrc && (
          <img
            src={project.imageSrc}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <p className="text-xs font-black uppercase tracking-tight p-2 leading-tight line-clamp-2">
        {project.title}
      </p>
    </motion.button>
  );
}

function ScrollCard({ project, index, isVisible, onSelect }) {
  return (
    <motion.div
      className="flex-shrink-0 w-64 tablet:w-72 laptop:w-80 rounded-2xl overflow-hidden border transition-colors duration-200 cursor-pointer
        bg-neutral-100 dark:bg-neutral-900
        border-neutral-200 dark:border-neutral-800
        hover:border-neutral-400 dark:hover:border-neutral-600
        text-neutral-900 dark:text-white"
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, x: 40 }}
      animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
      whileHover={{ y: -4 }}
    >
      <div className="h-44 laptop:h-48 overflow-hidden bg-neutral-200 dark:bg-neutral-800">
        {project.imageSrc && (
          <img
            src={project.imageSrc}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        )}
      </div>
      <div className="p-4 laptop:p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-sm font-black uppercase tracking-tight leading-tight flex-1">
            {project.title}
          </h3>
          <svg
            width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            className="flex-shrink-0 opacity-30 mt-0.5"
          >
            <path d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </div>
        <p className="text-xs leading-relaxed opacity-50 line-clamp-3">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection({ isVisible }) {
  const [selected, setSelected] = useState(null);
  const [mounted, setMounted] = useState(false);
  const projects = data.projects ?? [];

  useEffect(() => setMounted(true), []);

  return (
    <>
      <div className="container mx-auto px-4 laptop:px-0 w-full">
        <motion.h2
          className="text-2xl font-bold mb-6 laptop:mb-8 text-neutral-900 dark:text-white"
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          Projects.
        </motion.h2>

        {/* Mobile: 2-column grid */}
        <div className="grid grid-cols-2 gap-3 laptop:hidden">
          {projects.map((project, i) => (
            <GridCard
              key={project.id}
              project={project}
              index={i}
              isVisible={isVisible}
              onSelect={setSelected}
            />
          ))}
        </div>

        {/* Desktop: horizontal scroll */}
        <div className="hidden laptop:flex gap-5 overflow-x-auto pb-4 no-scrollbar">
          {projects.map((project, i) => (
            <ScrollCard
              key={project.id}
              project={project}
              index={i}
              isVisible={isVisible}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {mounted && <ProjectDrawer project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
