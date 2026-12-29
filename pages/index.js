import React, { useRef, useEffect, useCallback, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Head from "next/head";
import Button from "../components/Button";
import Link from "next/link";
import Cursor from "../components/Cursor";
import FloatingTarget from "../components/FloatingTarget";
import WorkList from "../components/WorkList";
import AboutSection from "../components/AboutSection";
import ProjectsSection from "../components/ProjectsSection";

import data from "../data/portfolio.json";

const EASE = [0.76, 0, 0.24, 1];

const LABELS = ["home", "work", "projects", "about", "contact"];
const TOTAL = LABELS.length;

// Sections are at least one screen tall and grow when content needs more room.
// The bottom padding keeps content clear of the fixed nav.
const SECTION = "screen-section flex flex-col justify-center pt-20 pb-28";
const CONTAINER = "w-full max-w-screen-desktop mx-auto px-5 tablet:px-8 laptop:px-12";

const Chevron = ({ d }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export default function Home() {
  const heroRef = useRef();
  const sectionRefs = useRef([]);
  const [current, setCurrent] = useState(0);
  const [seen, setSeen] = useState(new Set([0]));
  const [isTouch, setIsTouch] = useState(null);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  // The current section is whichever one crosses the middle of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = sectionRefs.current.indexOf(entry.target);
          setCurrent(index);
          setSeen((prev) => (prev.has(index) ? prev : new Set([...prev, index])));
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback((i) => {
    const index = Math.max(0, Math.min(TOTAL - 1, i));
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // Arrow keys jump between sections, unless the section is taller than the
  // screen, where they need to scroll normally.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      if (document.querySelector('[role="dialog"]')) return;
      if (sectionRefs.current[current]?.offsetHeight > window.innerHeight + 1) return;
      e.preventDefault();
      goTo(current + (e.key === "ArrowDown" ? 1 : -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, goTo]);

  const hasPrev = current > 0;
  const hasNext = current < TOTAL - 1;
  const setSection = (i) => (el) => { sectionRefs.current[i] = el; };
  const title = `${data.name} – ${data.headline}`;

  return (
    <div className={`relative ${data.showCursor ? "cursor-none" : ""}`}>
      {data.showCursor && <Cursor />}
      <Head>
        <title>{title}</title>
        <meta name="description" content={data.resume.description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={data.resume.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sgautam.in" />
      </Head>

      <Header />

      <main>
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section
          ref={(el) => { heroRef.current = el; sectionRefs.current[0] = el; }}
          className="screen-section relative flex flex-col items-center justify-center overflow-hidden"
        >
          {isTouch !== null && <FloatingTarget sectionRef={heroRef} ambient={isTouch} />}
          <motion.div
            className="relative text-center px-5 pointer-events-none select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: EASE }}
          >
            <h1
              className="font-black uppercase tracking-wide leading-none"
              style={{ fontSize: "clamp(3rem, 12vw, 11rem)" }}
            >
              {data.name}
            </h1>
            <p className="inline-block mt-3 px-3 py-1 rounded-full bg-white dark:bg-black text-base tablet:text-xl">
              {data.headline}
            </p>
          </motion.div>
        </section>

        {/* ── Work ─────────────────────────────────────────────── */}
        <section ref={setSection(1)} className={SECTION}>
          <div className={CONTAINER}>
            <motion.h2
              className="text-2xl font-bold mb-6 laptop:mb-8"
              initial={{ opacity: 0, y: 16 }}
              animate={seen.has(1) ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              Work.
            </motion.h2>
            <WorkList organizations={data.organizations ?? []} isVisible={seen.has(1)} />
          </div>
        </section>

        {/* ── Projects ─────────────────────────────────────────── */}
        <section ref={setSection(2)} className={SECTION}>
          <div className={CONTAINER}>
            <ProjectsSection isVisible={seen.has(2)} />
          </div>
        </section>

        {/* ── About ────────────────────────────────────────────── */}
        <section ref={setSection(3)} className={SECTION}>
          <div className={CONTAINER}>
            <AboutSection isVisible={seen.has(3)} isDark={isDark} />
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────────────── */}
        <section ref={setSection(4)} className={SECTION}>
          <motion.div
            className={CONTAINER}
            initial={{ opacity: 0, y: 40 }}
            animate={seen.has(4) ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <Footer />
          </motion.div>
        </section>
      </main>

      {/* ── Section nav ──────────────────────────────────────── */}
      <nav
        aria-label="Sections"
        className="fixed bottom-4 tablet:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center tablet:gap-3 px-2 tablet:px-5 rounded-full border shadow-md bg-neutral-900 border-neutral-700 text-white dark:bg-white dark:border-neutral-200 dark:text-black"
      >
        <button
          type="button"
          onClick={() => goTo(current - 1)}
          disabled={!hasPrev}
          className="hidden tablet:block py-3 opacity-60 hover:opacity-100 disabled:opacity-20 transition-opacity duration-200"
          aria-label="Previous section"
        >
          <Chevron d="M15 18l-6-6 6-6" />
        </button>

        {LABELS.map((label, i) => (
          <React.Fragment key={label}>
            {i > 0 && <span className="hidden tablet:inline opacity-20 text-sm select-none">|</span>}
            <button
              type="button"
              onClick={() => goTo(i)}
              aria-current={current === i ? "true" : undefined}
              className={`h-11 px-1.5 mob:px-2 tablet:px-1 text-xs tablet:text-sm uppercase tracking-tight tablet:tracking-widest transition-opacity duration-200 ${
                current === i ? "opacity-100 font-bold" : "opacity-60 hover:opacity-90"
              }`}
            >
              {label}
            </button>
          </React.Fragment>
        ))}

        <button
          type="button"
          onClick={() => goTo(current + 1)}
          disabled={!hasNext}
          className="hidden tablet:block py-3 opacity-60 hover:opacity-100 disabled:opacity-20 transition-opacity duration-200"
          aria-label="Next section"
        >
          <Chevron d="M9 18l6-6-6-6" />
        </button>
      </nav>

      {process.env.NODE_ENV === "development" && (
        <div className="fixed bottom-20 right-4 z-50">
          <Link href="/edit">
            <Button type="primary">Edit Data</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
