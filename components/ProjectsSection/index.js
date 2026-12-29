import { motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import Drawer from "../Drawer";
import data from "../../data/portfolio.json";

const EASE = [0.76, 0, 0.24, 1];

const ArrowOut = ({ className }) => (
  <svg
    width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    className={className}
  >
    <path d="M7 17L17 7M17 7H7M17 7v10" />
  </svg>
);

function ProjectCard({ project, index, isVisible, onSelect }) {
  return (
    <motion.button
      type="button"
      className="flex flex-col w-full text-left rounded-2xl overflow-hidden border transition-colors duration-200
        bg-neutral-100 dark:bg-neutral-900
        border-neutral-200 dark:border-neutral-800
        hover:border-neutral-400 dark:hover:border-neutral-600
        text-neutral-900 dark:text-white"
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
      whileHover={{ y: -4 }}
    >
      {project.imageSrc && (
        <span className="block w-full h-44 laptop:h-48 overflow-hidden">
          <img src={project.imageSrc} alt="" className="w-full h-full object-cover" />
        </span>
      )}
      <span className="block w-full p-5 laptop:p-7">
        <span className="flex items-start justify-between gap-3 mb-3">
          <span className="text-xl laptop:text-2xl font-black uppercase tracking-tight leading-tight">
            {project.title}
          </span>
          <ArrowOut className="flex-shrink-0 opacity-50 mt-1" />
        </span>
        <span className="text-sm laptop:text-base leading-relaxed opacity-70 line-clamp-4">
          {project.description}
        </span>
      </span>
    </motion.button>
  );
}

export default function ProjectsSection({ isVisible }) {
  const [selected, setSelected] = useState(null);
  const [mounted, setMounted] = useState(false);
  const close = useCallback(() => setSelected(null), []);
  const projects = data.projects ?? [];

  useEffect(() => setMounted(true), []);

  return (
    <>
      <motion.h2
        className="text-2xl font-bold mb-6 laptop:mb-8"
        initial={{ opacity: 0, y: 16 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        Projects.
      </motion.h2>

      <div className="grid gap-4 laptop:gap-6 tablet:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            isVisible={isVisible}
            onSelect={setSelected}
          />
        ))}
      </div>

      {mounted && (
        <Drawer openKey={selected?.id} label={selected?.title} onClose={close}>
          {selected && (
            <>
              {selected.imageSrc && (
                <img
                  src={selected.imageSrc}
                  alt={selected.title}
                  className="w-full h-52 tablet:h-60 object-cover rounded-xl mb-8"
                />
              )}
              <h2 className="text-2xl laptop:text-3xl font-black uppercase tracking-tight leading-tight mb-6">
                {selected.title}
              </h2>
              <p className="text-base leading-relaxed opacity-80 mb-10">
                {selected.description}
              </p>
              {selected.url?.trim() && (
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-900 dark:border-white text-sm font-bold uppercase tracking-widest hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-neutral-900 transition-colors duration-200"
                >
                  View Project
                  <ArrowOut />
                </a>
              )}
            </>
          )}
        </Drawer>
      )}
    </>
  );
}
