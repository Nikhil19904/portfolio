import React, { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import ExperienceCard from "./ExperienceCard";

const ExperienceCareerStrip = ({ experiences, selected, onOpen }) => {
  const stripRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = useCallback((index) => {
    const card = cardRefs.current[index];
    const strip = stripRef.current;
    if (!card || !strip) return;

    const offset =
      card.offsetLeft - strip.clientWidth / 2 + card.offsetWidth / 2;
    strip.scrollTo({ left: offset, behavior: "smooth" });
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const idx = Number(entry.target.dataset.index);
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { root: strip, threshold: [0.55, 0.75] }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [experiences.length]);

  return (
    <div className="w-full max-w-6xl">
      <p className="text-center text-gray-500 text-xs mb-4 px-2">
        Swipe the career strip · tap a card for full details
      </p>

      <div
        className="flex justify-center gap-2 mb-5 px-2 flex-wrap"
        role="tablist"
        aria-label="Experience years"
      >
        {experiences.map((exp, index) => {
          const isActive = activeIndex === index;
          return (
            <button
              key={exp.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => scrollToIndex(index)}
              className={`relative px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                isActive
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white border-transparent shadow-[0_0_20px_rgba(59,130,246,0.5)] scale-105"
                  : "bg-white/5 text-gray-400 border-white/10 hover:border-cyan-400/40 hover:text-cyan-300"
              }`}
            >
              {exp.yearLabel}
            </button>
          );
        })}
      </div>

      <div className="relative">
        <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-cyan-500/30 via-purple-500/40 to-pink-500/30 rounded-full pointer-events-none z-0" />

        <div
          ref={stripRef}
          className="career-strip flex overflow-x-auto gap-4 px-4 pb-6 pt-2 snap-x snap-mandatory scroll-smooth relative z-10"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              data-index={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`snap-center shrink-0 w-[min(88vw,340px)] transition-opacity duration-300 ${
                activeIndex === index ? "opacity-100" : "opacity-70"
              }`}
            >
              <div
                className={`h-1 w-12 mx-auto mb-3 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "bg-gradient-to-r from-cyan-400 to-pink-500 shadow-[0_0_12px_rgba(236,72,153,0.6)]"
                    : "bg-white/10"
                }`}
              />
              <ExperienceCard
                exp={exp}
                selected={selected}
                onOpen={onOpen}
                enableLayoutId
                className="h-full min-h-[280px]"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="flex justify-center gap-1.5 mt-2">
        {experiences.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to experience ${index + 1}`}
            onClick={() => scrollToIndex(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "w-6 bg-cyan-400"
                : "w-1.5 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ExperienceCareerStrip;
