import { useState, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1];

const LINES = [
  [
    { text: "A ", dim: true },
    {
      text: "full-stack engineer",
      card: {
        title: "Stack",
        desc: "3 years building across the full stack — from enterprise React/FastAPI apps to agentic AI products. Comfortable owning a feature end to end.",
        tags: ["React.js", "FastAPI", "Spring Boot", "Node.js", "PostgreSQL", "Docker", "Kubernetes"],
      },
    },
    { text: " building", dim: true },
  ],
  [
    { text: "scalable ", dim: true },
    {
      text: "web apps",
      card: {
        title: "Frontend & Backend",
        desc: "Built end-to-end features across frontend (React) and backend (FastAPI) for YTI, a scalable enterprise application — designing REST APIs, flexible PostgreSQL schemas, and async backend processes.",
        tags: ["React", "FastAPI", "REST APIs", "PostgreSQL", "Microservices"],
      },
    },
    { text: ",", dim: true },
  ],
  [
    { text: "agentic ", dim: true },
    {
      text: "AI systems",
      card: {
        title: "AI Products",
        desc: "Sole developer on Recre8 — shipped a RAG-based compliance Q&A system across ~20 source documents, an agentic pipeline processing ~250 sourced URLs, and an AI chart Q&A + dashboard system live across 100+ client facilities.",
        tags: ["RAG", "Vector Databases", "LLM Integration", "Embeddings", "Agentic Systems"],
      },
    },
    { text: ",", dim: true },
  ],
  [
    { text: "and ", dim: true },
    {
      text: "leading teams",
      card: {
        title: "Leadership",
        desc: "Leading a 5-person team on ARN, a parallel internal initiative targeting 7 workflows — 3 delivered to date, alongside GitHub and Docker migration milestones.",
        tags: ["Project Management", "Team Leadership", "Stakeholder Communication", "Cross-functional Coordination"],
      },
    },
    { text: ".", dim: true },
  ],
];

function FloatingCard({ card, rect, isDark }) {
  const above = rect.top > window.innerHeight * 0.55;
  const cardWidth = Math.min(300, window.innerWidth - 32);
  const left = Math.max(16, Math.min(rect.left, window.innerWidth - cardWidth - 16));
  const top = above ? rect.top - 12 : rect.bottom + 12;

  return createPortal(
    <AnimatePresence>
      <motion.div
        key={card.title}
        style={{
          position: "fixed",
          left,
          top,
          zIndex: 9999,
          minWidth: 200,
          maxWidth: cardWidth,
          pointerEvents: "none",
          ...(above ? { translateY: "-100%" } : {}),
        }}
        initial={{ opacity: 0, y: above ? -8 : 8, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: above ? -8 : 8, scale: 0.96 }}
        transition={{ duration: 0.18, ease: EASE }}
        className={`rounded-xl p-4 shadow-2xl border ${
          isDark
            ? "bg-neutral-900 border-neutral-700/60 text-white"
            : "bg-white border-neutral-300 text-black"
        }`}
      >
        <p className="text-xs uppercase tracking-widest opacity-40 mb-2 font-mono">
          {card.title}
        </p>
        <p className={`text-sm leading-relaxed mb-3 ${isDark ? "opacity-70" : "opacity-60"}`}>
          {card.desc}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {card.tags.map((tag, i) => (
            <span
              key={i}
              className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                isDark ? "bg-neutral-800 text-white/80" : "bg-neutral-100 text-black/70"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

export default function AboutSection({ isVisible, isDark }) {
  const [active, setActive] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const handleEnter = useCallback((e, card) => {
    setActive({ card, rect: e.currentTarget.getBoundingClientRect() });
  }, []);

  const handleLeave = useCallback(() => setActive(null), []);

  const handleTap = useCallback((e, card) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setActive(prev => prev?.card === card ? null : { card, rect });
  }, []);

  return (
    <div className="container mx-auto p-4 laptop:p-0">
      {LINES.map((segments, lineIdx) => (
        <motion.div
          key={lineIdx}
          className="font-black uppercase tracking-tight leading-none"
          style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: lineIdx * 0.12, ease: EASE }}
        >
          {segments.map((seg, segIdx) =>
            seg.dim ? (
              <span key={segIdx} style={{ opacity: isDark ? 0.2 : 0.4 }}>
                {seg.text}
              </span>
            ) : (
              <motion.span
                key={segIdx}
                className="cursor-default relative inline-block"
                onMouseEnter={(e) => handleEnter(e, seg.card)}
                onMouseLeave={handleLeave}
                onClick={(e) => handleTap(e, seg.card)}
                whileHover={{ opacity: 0.7 }}
                transition={{ duration: 0.15 }}
              >
                {seg.text}
              </motion.span>
            )
          )}
        </motion.div>
      ))}

      {mounted && active && (
        <FloatingCard card={active.card} rect={active.rect} isDark={isDark} />
      )}
    </div>
  );
}
