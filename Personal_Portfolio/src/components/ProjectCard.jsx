import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaEye, FaCode, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectCard = ({ project, index }) => {
  const hasLive = Boolean(project.liveLink);
  const cardRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative h-full [perspective:1000px]"
    >
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-40 blur-sm group-hover:opacity-70 transition-opacity duration-500 project-border-pulse" />

      <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-[#0f0824]/95 backdrop-blur-xl border border-white/10 shadow-xl group-hover:shadow-[0_20px_50px_rgba(59,130,246,0.25)] transition-shadow duration-500">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20 overflow-hidden rounded-2xl">
          <div className="project-shine absolute inset-0" />
        </div>

        <div className="relative h-52 overflow-hidden">
          <motion.img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0824] via-[#0f0824]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-transparent to-purple-500/0 group-hover:from-cyan-500/20 group-hover:to-purple-500/20 transition-all duration-500" />

          <div className="absolute top-3 right-3 flex gap-2">
            {index === 0 && (
              <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-pink-500/90 text-white shadow-lg">
                Featured
              </span>
            )}
            <span className="px-2.5 py-1 text-[10px] font-medium rounded-full bg-black/50 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
              {project.tech[0]}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-lg font-bold text-white drop-shadow-lg">{project.title}</h3>
          </div>

          <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300">
            <motion.div
              initial={false}
              className="flex gap-3"
            >
              {hasLive ? (
                <motion.a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-semibold shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                >
                  <FaEye /> Live
                </motion.a>
              ) : (
                <span className="px-3 py-2 rounded-xl bg-white/10 text-xs text-slate-400 border border-white/15 backdrop-blur-md">
                  Soon
                </span>
              )}
              <motion.a
                href={project.codeLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 border border-white/25 text-white text-xs font-semibold backdrop-blur-md hover:bg-white/25"
              >
                <FaGithub /> Code
              </motion.a>
            </motion.div>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1 group-hover:text-slate-300 transition-colors">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 + i * 0.04 }}
                className="px-2.5 py-1 text-[10px] sm:text-xs font-medium rounded-full bg-white/5 text-slate-300 border border-white/10 group-hover:border-cyan-500/30 group-hover:text-cyan-200/90 transition-colors"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          <div className="flex gap-2 pt-4 border-t border-white/10">
            {hasLive ? (
              <motion.a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-semibold relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <FaExternalLinkAlt /> Live
                </span>
              </motion.a>
            ) : (
              <span className="flex-1 inline-flex items-center justify-center py-2.5 rounded-xl bg-white/5 text-slate-500 text-xs border border-white/10">
                No live link
              </span>
            )}
            <motion.a
              href={project.codeLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, borderColor: "rgba(192, 132, 252, 0.6)" }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-purple-500/35 text-purple-200 text-xs font-semibold hover:bg-purple-500/15 transition-colors"
            >
              <FaCode /> Source
            </motion.a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
