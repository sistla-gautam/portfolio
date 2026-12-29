import { motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import Drawer from "../Drawer";

const EASE = [0.76, 0, 0.24, 1];

export default function WorkList({ organizations, isVisible }) {
  const [selected, setSelected] = useState(null);
  const [mounted, setMounted] = useState(false);
  const close = useCallback(() => setSelected(null), []);
  const reversed = [...organizations].reverse();

  useEffect(() => setMounted(true), []);

  return (
    <>
      <div>
        {reversed.map((org, i) => (
          <motion.div
            key={org.id ?? i}
            className="border-t border-neutral-300 dark:border-neutral-800 group"
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}
          >
            <motion.button
              type="button"
              className="w-full text-left flex items-center gap-4 tablet:gap-6 laptop:gap-10 py-5 laptop:py-6 tablet:px-3 laptop:px-6 rounded-lg transition-colors duration-200 hover:bg-neutral-900/5 dark:hover:bg-white/5"
              whileHover={{ x: 6 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={() => setSelected(org)}
            >
              {/* Index */}
              <span className="text-xs w-6 flex-shrink-0 font-mono opacity-50">
                {String(reversed.length - i).padStart(2, "0")}
              </span>

              {/* Company + Role */}
              <span className="block flex-1 min-w-0">
                <span className="block text-xl laptop:text-3xl font-black uppercase tracking-tight leading-none opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                  {org.name}
                </span>
                <span className="block text-sm mt-1 opacity-70">{org.role}</span>
                <span className="block text-xs mt-1 font-mono opacity-50 tablet:hidden">
                  {org.period}
                </span>
              </span>

              {/* Period */}
              <span className="text-xs w-28 flex-shrink-0 text-right font-mono opacity-60 hidden tablet:block">
                {org.period}
              </span>

              {/* Description */}
              <span className="text-sm leading-relaxed flex-1 hidden laptop:block opacity-60 group-hover:opacity-90 transition-opacity duration-300">
                {org.description}
              </span>

              {/* Arrow */}
              <svg
                width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="flex-shrink-0 opacity-50 group-hover:opacity-90 transition-opacity duration-300"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </motion.button>
          </motion.div>
        ))}
        <div className="border-t border-neutral-300 dark:border-neutral-800" />
      </div>

      {mounted && (
        <Drawer openKey={selected?.id} label={selected?.role} onClose={close}>
          {selected && (
            <>
              <h2 className="text-3xl laptop:text-4xl font-black uppercase tracking-tight leading-none mb-2">
                {selected.name}
              </h2>
              <p className="text-base opacity-70 mb-1">{selected.role}</p>
              <p className="text-xs font-mono opacity-60 mb-8">{selected.period}</p>

              <p className="text-base leading-relaxed opacity-80 mb-8 border-t border-neutral-200 dark:border-neutral-800 pt-8">
                {selected.description}
              </p>

              {(selected.bullets ?? []).length > 0 && (
                <ul className="space-y-5">
                  {selected.bullets.map((bullet, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 0.8, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.07, duration: 0.35, ease: EASE }}
                      className="flex gap-3 text-base leading-relaxed"
                    >
                      <span className="opacity-50 flex-shrink-0 font-mono text-xs pt-1">—</span>
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
              )}
            </>
          )}
        </Drawer>
      )}
    </>
  );
}
