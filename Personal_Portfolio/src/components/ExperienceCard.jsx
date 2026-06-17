import React from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const ExperienceCard = ({
  exp,
  selected,
  onOpen,
  enableLayoutId = true,
  className = "",
}) => {
  const isSelected = selected?.id === exp.id;

  return (
    <motion.div
      role="button"
      tabIndex={0}
      layout
      onClick={() => onOpen(exp)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(exp);
        }
      }}
      whileHover={{
        rotateY: 6,
        rotateX: -4,
        scale: 1.03,
        boxShadow:
          "0 20px 60px rgba(59,130,246,0.3), 0 0 40px rgba(236,72,153,0.4)",
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 180, damping: 12 }}
      className={`relative cursor-pointer backdrop-blur-xl bg-gradient-to-br from-white/10 via-white/5 to-white/0 border border-cyan-500/30 rounded-3xl p-6 sm:p-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 ${
        isSelected ? "ring-2 ring-cyan-400/60" : ""
      } ${className}`}
      aria-label={`View details for ${exp.role} at ${exp.company}`}
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-400/20 via-purple-500/20 to-pink-500/20 blur-md opacity-60" />
      <div className="relative z-10">
        <div className="flex items-center mb-4">
          <motion.div
            {...(enableLayoutId
              ? { layoutId: `exp-icon-${exp.id}` }
              : {})}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-400 shadow-inner border border-cyan-400/40 shrink-0"
          >
            <Briefcase size={26} />
          </motion.div>
          <div className="ml-3 sm:ml-4 min-w-0">
            <motion.h2
              {...(enableLayoutId
                ? { layoutId: `exp-role-${exp.id}` }
                : {})}
              className="text-lg sm:text-xl font-semibold text-white truncate"
            >
              {exp.role}
            </motion.h2>
            <motion.p
              {...(enableLayoutId
                ? { layoutId: `exp-company-${exp.id}` }
                : {})}
              className="text-sm font-medium text-purple-400 truncate"
            >
              {exp.company}
            </motion.p>
          </div>
        </div>

        <span className="inline-block mb-2 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/25">
          {exp.yearLabel}
        </span>

        <p className="text-sm text-gray-400 mb-2 italic">{exp.period}</p>
        <p className="text-sm text-gray-300 leading-relaxed line-clamp-3 mb-3">
          {exp.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {exp.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-white/5 text-gray-400 border border-white/10"
            >
              {t}
            </span>
          ))}
          {exp.tech.length > 4 && (
            <span className="px-2 py-0.5 text-[10px] text-cyan-400/80">
              +{exp.tech.length - 4}
            </span>
          )}
        </div>

        <span className="text-xs font-medium text-cyan-400/90">
          View details →
        </span>
      </div>
    </motion.div>
  );
};

export default ExperienceCard;
