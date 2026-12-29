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
        desc: "3+ years building backend and full-stack systems, from enterprise and industrial IoT apps to AI products. I take work from client requirements through CI/CD to AWS.",
        tags: ["Python", "Java", "TypeScript", "FastAPI", "Spring Boot", "React", "PostgreSQL", "Docker", "AWS"],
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
        desc: "Own the full backend and delivery of Recre8: 164 endpoints, 51 tables, JWT auth, rate limiting and CI/CD to AWS. Before that, SSO, user sync and live-data dashboards for YTI's industrial IoT platform.",
        tags: ["REST APIs", "OAuth2/OIDC", "Keycloak", "Celery", "Redis", "React", "SvelteKit"],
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
        desc: "Multi-node LangGraph pipelines for Recre8, with structured output, guardrails and human review. Cut the LLM cost of a dashboard refresh by about 95%, and built chart Q&A covering 44 charts.",
        tags: ["LangGraph", "Tool Calling", "Structured Output", "Guardrails", "Human-in-the-loop"],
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
        desc: "Led a team of 5 on ARN through planning and a 6-month delivery of all 7 workflows, in a PHP 5 to PHP 8 upgrade and full site rebuild.",
        tags: ["Project Management", "Team Leadership", "Stakeholder Communication", "Cross-functional Coordination"],
      },
    },
    { text: ".", dim: true },
  ],
];

function FloatingCard({ card, rect, isDark }) {
  // On small screens, dock the card above the nav so it can't run off screen
  const docked = window.innerWidth < 768 || window.innerHeight < 500;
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
          zIndex: 80,
          pointerEvents: "none",
          ...(docked
            ? { left: 16, right: 16, bottom: 76, maxWidth: 480, margin: "0 auto" }
            : { left, top, minWidth: 200, maxWidth: cardWidth }),
          ...(above && !docked ? { translateY: "-100%" } : {}),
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

  // The card is pinned to the screen, so close it once the page moves
  useEffect(() => {
    if (!active) return;
    const close = () => setActive(null);
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, [active]);

  // Taps also fire pointer enter/leave, so only a mouse may hover
  const handleEnter = useCallback((e, card) => {
    if (e.pointerType !== "mouse") return;
    setActive({ card, rect: e.currentTarget.getBoundingClientRect() });
  }, []);

  const handleLeave = useCallback((e) => {
    if (e.pointerType === "mouse") setActive(null);
  }, []);

  const handleTap = useCallback((e, card) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setActive(prev => prev?.card === card ? null : { card, rect });
  }, []);

  return (
    <div>
      {LINES.map((segments, lineIdx) => (
        <motion.div
          key={lineIdx}
          className="font-black uppercase tracking-tight leading-none"
          style={{ fontSize: "clamp(min(2.5rem, 10.5vw), 7vw, 6rem)" }}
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
              <motion.button
                key={segIdx}
                type="button"
                className="relative inline-block text-left font-black uppercase tracking-tight leading-none"
                onPointerEnter={(e) => handleEnter(e, seg.card)}
                onPointerLeave={handleLeave}
                onClick={(e) => handleTap(e, seg.card)}
                whileHover={{ opacity: 0.7 }}
                transition={{ duration: 0.15 }}
              >
                {seg.text}
              </motion.button>
            )
          )}
        </motion.div>
      ))}

      <p className="mt-6 text-sm opacity-60">Tap or hover the bright words for details.</p>

      {mounted && active && (
        <FloatingCard card={active.card} rect={active.rect} isDark={isDark} />
      )}
    </div>
  );
}
