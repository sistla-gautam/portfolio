import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1];

// Side panel shared by the Work and Projects sections. Full width on phones.
export default function Drawer({ openKey, label, onClose, children }) {
  const isOpen = openKey != null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    // Stop the page behind the panel from scrolling
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div key={openKey}>
          <motion.div
            className="fixed inset-0 z-[100] bg-black/20 dark:bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className="fixed z-[101] top-0 right-0 h-full w-full tablet:w-[440px] laptop:w-[480px] bg-white dark:bg-[#0a0a0a] text-neutral-900 dark:text-white border-l border-neutral-200 dark:border-neutral-800 overflow-y-auto overscroll-contain"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="sticky top-0 z-10 px-3 tablet:px-5 laptop:px-7 py-3 bg-white dark:bg-[#0a0a0a]">
              <button
                type="button"
                autoFocus
                onClick={onClose}
                className="w-11 h-11 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-200"
                aria-label="Close"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="px-6 tablet:px-8 laptop:px-10 pt-2 pb-12">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
