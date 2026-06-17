import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Briefcase,
  MapPin,
  Users,
  ExternalLink,
  Award,
  ChevronRight,
} from "lucide-react";

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants = {
  hidden: { x: "100%", opacity: 0.6 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 280, damping: 32 },
  },
  exit: {
    x: "100%",
    opacity: 0,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

const listItemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.08 + i * 0.06, duration: 0.35 },
  }),
};

const ExperienceDetailPanel = ({ experience, onClose }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (experience) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [experience, onClose]);

  const hasCompanyLink = Boolean(experience?.links?.company);
  const hasCertificate = Boolean(experience?.links?.certificate);

  return (
    <AnimatePresence>
      {experience && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exp-panel-title"
            className="fixed top-0 right-0 z-[101] h-full w-full max-w-lg sm:max-w-xl md:max-w-2xl bg-[#0a0a18]/95 backdrop-blur-2xl border-l border-cyan-500/30 shadow-[-20px_0_80px_rgba(59,130,246,0.25)] overflow-y-auto"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/5 to-pink-500/10 pointer-events-none" />

            <div className="relative z-10 p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 mb-8">
                <div className="flex items-center gap-4 min-w-0">
                  <motion.div
                    layoutId={`exp-icon-${experience.id}`}
                    className="shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/25 to-purple-500/25 flex items-center justify-center text-cyan-400 border border-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                  >
                    <Briefcase size={28} />
                  </motion.div>
                  <div className="min-w-0">
                    <motion.h2
                      layoutId={`exp-role-${experience.id}`}
                      id="exp-panel-title"
                      className="text-xl sm:text-2xl font-bold text-white truncate"
                    >
                      {experience.role}
                    </motion.h2>
                    <motion.p
                      layoutId={`exp-company-${experience.id}`}
                      className="text-purple-400 font-medium"
                    >
                      {experience.company}
                    </motion.p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="shrink-0 p-2 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-cyan-400/50 hover:bg-white/5 transition-colors"
                  aria-label="Close details"
                >
                  <X size={22} />
                </button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex flex-wrap gap-2 mb-6"
              >
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {experience.type}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 text-xs text-gray-400 rounded-full bg-white/5 border border-white/10">
                  <MapPin size={12} className="text-purple-400" />
                  {experience.location}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 text-xs text-gray-400 rounded-full bg-white/5 border border-white/10">
                  <Users size={12} className="text-pink-400" />
                  Team: {experience.teamSize}
                </span>
              </motion.div>

              <p className="text-sm text-gray-400 italic mb-6">{experience.period}</p>

              <section className="mb-8">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-400 mb-3">
                  Key contributions
                </h3>
                <ul className="space-y-3">
                  {experience.highlights.map((item, i) => (
                    <motion.li
                      key={i}
                      custom={i}
                      variants={listItemVariants}
                      initial="hidden"
                      animate="visible"
                      className="flex gap-3 text-sm text-gray-300 leading-relaxed"
                    >
                      <ChevronRight
                        size={16}
                        className="shrink-0 mt-0.5 text-purple-400"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </section>

              <section className="mb-8">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-400 mb-3">
                  Tools & stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {experience.tech.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.15 + i * 0.04 }}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg bg-gradient-to-r from-cyan-400/15 via-purple-500/15 to-pink-500/15 text-white border border-white/10"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </section>

              {experience.screenshots?.length > 0 && (
                <section className="mb-8">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-cyan-400 mb-3">
                    Screenshots
                  </h3>
                  <div className="grid gap-4">
                    {experience.screenshots.map((shot, i) => (
                      <motion.figure
                        key={i}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.08 }}
                        className="overflow-hidden rounded-2xl border border-white/10 bg-black/30"
                      >
                        <img
                          src={shot.src}
                          alt={shot.caption}
                          className="w-full h-44 sm:h-52 object-cover object-top"
                          loading="lazy"
                        />
                        <figcaption className="px-4 py-2 text-xs text-gray-400 border-t border-white/5">
                          {shot.caption}
                        </figcaption>
                      </motion.figure>
                    ))}
                  </div>
                </section>
              )}

              <motion.div
                layout
                className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10"
              >
                {hasCompanyLink && (
                  <a
                    href={experience.links.company}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 flex-1 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-[0_0_25px_rgba(59,130,246,0.35)]"
                  >
                    <ExternalLink size={16} />
                    Company site
                  </a>
                )}
                {hasCertificate && (
                  <a
                    href={experience.links.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 flex-1 px-5 py-3 rounded-xl border border-cyan-400/50 text-cyan-300 text-sm font-semibold hover:bg-cyan-400/10 transition-colors"
                  >
                    <Award size={16} />
                    View certificate
                  </a>
                )}
              </motion.div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default ExperienceDetailPanel;
