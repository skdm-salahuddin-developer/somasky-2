"use client";

import { useEffect, useState } from "react";

const SPARKLES = [
  { top: "6%", left: "12%", size: 2, opacity: 0.55, delay: "0s" },
  { top: "11%", left: "78%", size: 2.5, opacity: 0.7, delay: "1.2s" },
  { top: "18%", left: "34%", size: 2, opacity: 0.4, delay: "0.6s" },
  { top: "24%", left: "91%", size: 2.5, opacity: 0.65, delay: "2.1s" },
  { top: "31%", left: "6%", size: 2, opacity: 0.75, delay: "0.9s" },
  { top: "37%", left: "54%", size: 2, opacity: 0.45, delay: "1.7s" },
  { top: "44%", left: "84%", size: 2, opacity: 0.5, delay: "0.3s" },
  { top: "51%", left: "19%", size: 2.5, opacity: 0.6, delay: "2.5s" },
  { top: "58%", left: "67%", size: 2, opacity: 0.7, delay: "1.4s" },
  { top: "64%", left: "41%", size: 2, opacity: 0.45, delay: "0.8s" },
  { top: "71%", left: "93%", size: 2, opacity: 0.55, delay: "1.9s" },
  { top: "77%", left: "14%", size: 2.5, opacity: 0.65, delay: "0.4s" },
  { top: "83%", left: "59%", size: 2, opacity: 0.5, delay: "2.2s" },
  { top: "89%", left: "28%", size: 2.5, opacity: 0.7, delay: "1.1s" },
  { top: "94%", left: "81%", size: 2, opacity: 0.5, delay: "0.7s" },
];

export function SparklesBackground() {
  const [pos, setPos] = useState<{
    x: number;
    y: number;
    visible: boolean;
    expanded: boolean;
  }>({
    x: -100,
    y: -100,
    visible: false,
    expanded: false,
  });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, input, [role='button'], .group")
      );
      setPos({ x: e.clientX, y: e.clientY, visible: true, expanded: isInteractive });
    };
    const onLeave = () => setPos((p) => ({ ...p, visible: false, expanded: false }));
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      >
        {/* Subtle ambient sky-blue glows */}
        <div className="absolute top-[18%] left-[10%] h-[420px] w-[420px] rounded-full bg-sky-500/[0.05] blur-[140px]" />
        <div className="absolute top-[52%] right-[8%] h-[480px] w-[480px] rounded-full bg-sky-500/[0.05] blur-[150px]" />
        <div className="absolute bottom-[10%] left-[30%] h-[400px] w-[400px] rounded-full bg-sky-500/[0.04] blur-[140px]" />
        {SPARKLES.map((s, idx) => (
          <span
            key={idx}
            style={{
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
              animationDelay: s.delay,
              animationDuration: `${6 + (idx % 4) * 2}s`,
            }}
            className="absolute rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)] animate-sparkle"
          />
        ))}
      </div>

      {/* Custom Ringed Sky-Blue Cursor */}
      {pos.visible && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
          }}
          className="fixed top-0 left-0 z-50 pointer-events-none -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center"
        >
          <span
            className={`rounded-full border border-sky-400/30 flex items-center justify-center transition-all duration-200 ${
              pos.expanded ? "h-11 w-11 border-sky-400/50" : "h-7 w-7"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#2ea3f2] shadow-[0_0_4px_rgba(46,163,242,0.45)]" />
          </span>
        </div>
      )}
    </>
  );
}
