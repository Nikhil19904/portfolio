import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, LayoutGroup } from "framer-motion";
import { experiences } from "../data/experience";
import ExperienceDetailPanel from "../components/ExperienceDetailPanel";
import ExperienceTimeline from "../components/ExperienceTimeline";
import ExperienceCareerStrip from "../components/ExperienceCareerStrip";
import { useMediaQuery } from "../hooks/useMediaQuery";

const Experience = () => {
  const bgRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const openDetail = useCallback((exp) => setSelected(exp), []);
  const closeDetail = useCallback(() => setSelected(null), []);

  useEffect(() => {
    const canvas = bgRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    let w;
    let h;
    let frameId;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(0,255,255,0.1)";
      ctx.lineWidth = 0.6;

      const gap = 40;
      for (let x = 0; x < w; x += gap) {
        for (let y = 0; y < h; y += gap) {
          const offset =
            Math.sin((x + t) * 0.005) * 2 + Math.cos((y + t) * 0.005) * 2;
          ctx.strokeRect(x + offset, y + offset, gap, gap);
        }
      }
      t += 1.5;
      frameId = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <LayoutGroup id="experience">
      <div className="relative min-h-screen overflow-hidden bg-[#050510] text-white flex flex-col items-center py-24 px-4">
        <canvas
          ref={bgRef}
          className="absolute inset-0 w-full h-full opacity-30"
          aria-hidden="true"
        />

        <div className="absolute top-0 left-0 w-[30rem] h-[30rem] bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[35rem] h-[35rem] bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse" />

        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center mb-4 tracking-tight relative z-10"
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          My{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Experience Journey
          </span>
        </motion.h1>

        <motion.p
          className="text-center text-gray-500 text-sm mb-8 md:mb-12 relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {isDesktop
            ? "Click a card to view full details"
            : "Swipe through roles · tap for details"}
        </motion.p>

        <div className="relative z-10 w-full flex flex-col items-center">
          {isDesktop ? (
            <ExperienceTimeline
              experiences={experiences}
              selected={selected}
              onOpen={openDetail}
            />
          ) : (
            <ExperienceCareerStrip
              experiences={experiences}
              selected={selected}
              onOpen={openDetail}
            />
          )}
        </div>

        <ExperienceDetailPanel experience={selected} onClose={closeDetail} />

        <style>{`
          @keyframes ping-slow {
            0%, 100% { transform: translate(-50%, 0) scale(1); opacity: 1; }
            50% { transform: translate(-50%, 0) scale(1.15); opacity: 0.85; }
          }
          .animate-ping-slow {
            animation: ping-slow 2.5s ease-in-out infinite;
          }
          .line-clamp-3 {
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .career-strip {
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .career-strip::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </div>
    </LayoutGroup>
  );
};

export default Experience;
