import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

const COLS = 24;
const ROWS = 14;
const COUNT = COLS * ROWS;
const LERP = 0.18;
const AMBIENT_LERP = 0.04;
const LINE_LENGTH_RATIO = 0.45;

function lerpAngle(a, b, t) {
  let diff = b - a;
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  return a + diff * t;
}

export default function MagneticFilings({ sectionRef, ambient = false }) {
  const canvasRef = useRef();
  const anglesRef = useRef(new Float32Array(COUNT));
  const mouseRef = useRef({ x: null, y: null });
  const rafRef = useRef();
  const startTimeRef = useRef(null);
  const { resolvedTheme } = useTheme();
  const themeRef = useRef(resolvedTheme);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

  useEffect(() => {
    const section = sectionRef?.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    if (!ambient) section.addEventListener("mousemove", onMove);

    const resize = () => {
      // Draw at the screen's real resolution so lines stay sharp on phones
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = section.offsetWidth * dpr;
      canvas.height = section.offsetHeight * dpr;
      canvas.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const tick = (timestamp) => {
      rafRef.current = requestAnimationFrame(tick);
      // Skip drawing while the hero is scrolled out of view
      if (section.getBoundingClientRect().bottom <= 0) return;

      if (startTimeRef.current === null) startTimeRef.current = timestamp;
      const t = (timestamp - startTimeRef.current) / 1000;

      const ctx = canvas.getContext("2d");
      const w = section.offsetWidth;
      const h = section.offsetHeight;

      let mx, my, lerp;
      if (ambient) {
        // Lissajous attractor — two slightly mismatched sine waves
        mx = w * 0.5 + Math.cos(t * 0.31) * w * 0.32;
        my = h * 0.5 + Math.sin(t * 0.47) * h * 0.30;
        lerp = AMBIENT_LERP;
      } else {
        mx = mouseRef.current.x;
        my = mouseRef.current.y;
        lerp = LERP;
      }

      ctx.clearRect(0, 0, w, h);

      const isDark = themeRef.current !== "light";
      ctx.strokeStyle = isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.35)";
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";

      const cellW = w / COLS;
      const cellH = h / ROWS;
      const halfLen = Math.min(cellW, cellH) * LINE_LENGTH_RATIO;

      for (let i = 0; i < COUNT; i++) {
        const col = i % COLS;
        const row = (i / COLS) | 0;
        const cx = (col + 0.5) * cellW;
        const cy = (row + 0.5) * cellH;

        if (ambient || mx !== null) {
          const target = Math.atan2(my - cy, mx - cx) * (180 / Math.PI);
          anglesRef.current[i] = lerpAngle(anglesRef.current[i], target, lerp);
        }

        const rad = anglesRef.current[i] * (Math.PI / 180);
        const dx = Math.cos(rad) * halfLen;
        const dy = Math.sin(rad) * halfLen;

        ctx.beginPath();
        ctx.moveTo(cx - dx, cy - dy);
        ctx.lineTo(cx + dx, cy + dy);
        ctx.stroke();
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (!ambient) section.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [sectionRef, ambient]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}
