import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const EASE = [0.76, 0, 0.24, 1];

function WorkDrawer({ org, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <AnimatePresence>
      {org && (
        <div key={org.id}>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[100] bg-black/20 dark:bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed z-[101] top-0 right-0 h-full w-full tablet:w-[440px] laptop:w-[480px] bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white border-l border-neutral-200 dark:border-neutral-800 overflow-y-auto"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="p-8 laptop:p-10">
              {/* Close */}
              <button
                onClick={onClose}
                className="mb-10 opacity-30 hover:opacity-100 transition-opacity duration-200"
                aria-label="Close"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              {/* Header */}
              <h2 className="text-3xl laptop:text-4xl font-black uppercase tracking-tight leading-none mb-2">
                {org.name}
              </h2>
              <p className="text-base opacity-50 mb-1">{org.role}</p>
              <p className="text-xs font-mono opacity-30 mb-8">{org.period}</p>

              <p className="text-sm leading-relaxed opacity-60 mb-10 border-t border-neutral-200 dark:border-neutral-800 pt-8">
                {org.description}
              </p>

              {/* Bullets */}
              {(org.bullets ?? []).length > 0 && (
                <ul className="space-y-5">
                  {org.bullets.map((bullet, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.07, duration: 0.35, ease: EASE }}
                      className="flex gap-3 text-sm leading-relaxed opacity-65"
                    >
                      <span className="opacity-40 flex-shrink-0 font-mono text-xs pt-0.5">—</span>
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default function WorkList({ organizations, isVisible }) {
  const [selected, setSelected] = useState(null);
  const [mounted, setMounted] = useState(false);
  const reversed = [...organizations].reverse();

  useEffect(() => setMounted(true), []);

  return (
    <>
      <div>
        {reversed.map((org, i) => (
          <motion.div
            key={org.id ?? i}
            className="border-t border-neutral-200/30 dark:border-neutral-800/30 group"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}
          >
            <motion.div
              className="flex items-center gap-6 laptop:gap-10 py-5 laptop:py-7 px-3 laptop:px-6 cursor-pointer rounded-lg transition-colors duration-200 hover:bg-neutral-900/5 dark:hover:bg-white/[0.03]"
              whileHover={{ x: 6 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={() => setSelected(org)}
            >
              {/* Index */}
              <span className="text-xs w-6 flex-shrink-0 font-mono opacity-40 dark:opacity-20 group-hover:opacity-60 transition-opacity duration-300">
                {String(reversed.length - i).padStart(2, "0")}
              </span>

              {/* Company + Role */}
              <div className="flex-1 min-w-0">
                <h3 className="text-xl laptop:text-3xl font-black uppercase tracking-tight leading-none opacity-40 dark:opacity-25 group-hover:opacity-100 transition-opacity duration-300">
                  {org.name}
                </h3>
                <p className="text-sm mt-1 opacity-35 dark:opacity-15 group-hover:opacity-50 transition-opacity duration-300">
                  {org.role}
                </p>
              </div>

              {/* Period */}
              <p className="text-xs w-28 flex-shrink-0 text-right font-mono opacity-35 dark:opacity-15 group-hover:opacity-40 transition-opacity duration-300 hidden tablet:block">
                {org.period}
              </p>

              {/* Description */}
              <p className="text-sm leading-relaxed flex-1 hidden laptop:block opacity-35 dark:opacity-15 group-hover:opacity-55 transition-opacity duration-300">
                {org.description}
              </p>

              {/* Arrow */}
              <svg
                width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="flex-shrink-0 opacity-30 group-hover:opacity-80 transition-opacity duration-300"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </motion.div>
          </motion.div>
        ))}
        <div className="border-t border-neutral-200/30 dark:border-neutral-800/30" />
      </div>

      {mounted && <WorkDrawer org={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
