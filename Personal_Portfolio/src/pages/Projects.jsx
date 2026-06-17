import React, { useMemo } from "react";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

const PARTICLE_COUNT = 18;

function buildParticles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    size: 2 + (i % 4),
    top: (i * 19 + 5) % 100,
    left: (i * 27 + 13) % 100,
    duration: 9 + (i % 5),
    delay: (i % 3) * 0.4,
  }));
}

const Projects = () => {
  const particles = useMemo(() => buildParticles(PARTICLE_COUNT), []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0120] text-white px-4 sm:px-6 py-24">
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-cyan-400/15 blur-sm project-float"
            style={{
              width: p.size,
              height: p.size,
              top: `${p.top}%`,
              left: `${p.left}%`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.header
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>
          <div className="w-28 h-1 mx-auto mt-4 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full shadow-[0_0_20px_rgba(168,85,247,0.5)]" />
          <p className="mt-5 text-slate-400 text-sm sm:text-base max-w-lg mx-auto">
            A collection of apps I&apos;ve designed and built — from marketplaces to full-stack platforms.
          </p>
        </motion.header>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </motion.div>
      </div>

      <style>{`
        @keyframes project-float {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(-14px); opacity: 1; }
        }
        .project-float {
          animation: project-float ease-in-out infinite;
        }
        @keyframes project-border-pulse {
          0%, 100% { opacity: 0.35; filter: hue-rotate(0deg); }
          50% { opacity: 0.65; filter: hue-rotate(25deg); }
        }
        .project-border-pulse {
          animation: project-border-pulse 3s ease-in-out infinite;
        }
        @keyframes project-shine {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }
        .project-shine {
          background: linear-gradient(
            105deg,
            transparent 40%,
            rgba(255, 255, 255, 0.12) 50%,
            transparent 60%
          );
          animation: project-shine 1.2s ease-in-out;
        }
        .group:hover .project-shine {
          animation: project-shine 1s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Projects;
