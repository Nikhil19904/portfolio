import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaDownload,
  FaMapMarkerAlt,
  FaArrowRight,
  FaFolderOpen,
  FaTools,
  FaBriefcase,
  FaPaperPlane,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import {
  profile,
  currently,
  stats,
  techStack,
  tabs,
  socialLinks,
  quickLinks,
} from "../data/about";

const socialIcons = {
  GitHub: <FaGithub />,
  LinkedIn: <FaLinkedin />,
  LeetCode: <SiLeetcode />,
  Instagram: <FaInstagram />,
};

const quickLinkIcons = {
  Projects: <FaFolderOpen />,
  Skills: <FaTools />,
  Experience: <FaBriefcase />,
  Contact: <FaPaperPlane />,
};

const accentMap = {
  cyan: {
    card: "hover:border-cyan-500/50 hover:bg-cyan-500/10",
    icon: "bg-cyan-500/15 text-cyan-400",
    arrow: "text-cyan-400",
  },
  purple: {
    card: "hover:border-purple-500/50 hover:bg-purple-500/10",
    icon: "bg-purple-500/15 text-purple-400",
    arrow: "text-purple-400",
  },
  pink: {
    card: "hover:border-pink-500/50 hover:bg-pink-500/10",
    icon: "bg-pink-500/15 text-pink-400",
    arrow: "text-pink-400",
  },
  green: {
    card: "hover:border-green-500/50 hover:bg-green-500/10",
    icon: "bg-green-500/15 text-green-400",
    arrow: "text-green-400",
  },
};

const PARTICLE_COUNT = 24;

function buildParticles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    size: 3 + (i % 5),
    top: (i * 17 + 7) % 100,
    left: (i * 23 + 11) % 100,
    duration: 8 + (i % 6),
    delay: (i % 4) * 0.5,
  }));
}

export default function About() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const particles = useMemo(() => buildParticles(PARTICLE_COUNT), []);

  const activeContent = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050510] text-white px-4 sm:px-6 py-20 sm:py-24">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-cyan-400/15 blur-sm about-float"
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

      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/15 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-fuchsia-500/15 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.header
          className="text-center mb-10"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h1>
          <div className="w-28 h-1 mx-auto mt-4 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full shadow-[0_0_20px_rgba(236,72,153,0.6)]" />
          <p className="mt-5 text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
            {profile.headline}
          </p>
        </motion.header>

        <motion.a
          href={currently.companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-wrap items-center justify-center gap-2 mx-auto mb-8 w-fit px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-sm hover:bg-cyan-500/20 transition-colors"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          <span className="text-gray-300">
            Currently ·{" "}
            <span className="text-cyan-300 font-semibold">{currently.role}</span>
            {" @ "}
            <span className="text-purple-300 font-semibold">{currently.company}</span>
          </span>
        </motion.a>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-10 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md p-4 text-center hover:border-cyan-500/30 transition-colors"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <p className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-[11px] sm:text-xs text-gray-400 mt-1 uppercase tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <div className="relative p-[2px] rounded-3xl bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 h-full">
              <div className="rounded-3xl bg-[#0d0128]/90 backdrop-blur-xl p-6 h-full flex flex-col items-center border border-white/5">
                <motion.div
                  className="relative mb-5"
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400 to-pink-500 opacity-50 blur-md" />
                  <img
                    src={profile.photo}
                    alt={`${profile.name} profile`}
                    className="relative w-48 h-48 sm:w-56 sm:h-56 object-cover rounded-2xl border-2 border-white/20 shadow-xl"
                  />
                </motion.div>

                <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
                <p className="text-cyan-400 font-medium text-sm mt-1">{profile.tagline}</p>

                <p className="flex items-center gap-1.5 text-gray-400 text-sm mt-3">
                  <FaMapMarkerAlt className="text-purple-400 shrink-0" />
                  {profile.location}
                </p>

                <div className="flex gap-3 mt-5">
                  {socialLinks.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-300 text-lg transition-all ${s.color}`}
                    >
                      {socialIcons[s.name]}
                    </a>
                  ))}
                </div>

                <div className="flex flex-col w-full gap-2 mt-6">
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <FaDownload /> Resume
                  </a>
                  <Link
                    to="/contact"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-cyan-500/40 text-cyan-300 text-sm font-semibold hover:bg-cyan-500/10 transition-colors"
                  >
                    Contact me <FaArrowRight className="text-xs" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-8 flex flex-col gap-5"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            <div className="rounded-3xl bg-[#0d0128]/80 backdrop-blur-xl border border-white/10 p-5 sm:p-6">
              <div
                className="flex gap-2 overflow-x-auto pb-1 mb-5 scrollbar-hide"
                role="tablist"
                aria-label="About sections"
              >
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                        : "bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:border-cyan-500/30"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="text-gray-300 text-sm sm:text-base leading-relaxed"
                >
                  {activeContent.paragraphs.map((p, i) => (
                    <p key={i} className={i > 0 ? "mt-3" : ""}>
                      {p}
                    </p>
                  ))}
                  {activeContent.bullets && (
                    <ul className="mt-4 space-y-2">
                      {activeContent.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-gray-300"
                        >
                          <span className="text-cyan-400 mt-1">▹</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-white/10">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-lg bg-gradient-to-r from-cyan-400/10 via-purple-500/10 to-pink-500/10 text-gray-200 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5">
              <h3 className="text-sm font-semibold text-white mb-1">
                Explore my work
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                Jump to other sections of the portfolio
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {quickLinks.map((link) => {
                  const accent = accentMap[link.accent];
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`group flex flex-col gap-2 p-3 rounded-xl border border-white/10 bg-black/20 transition-all duration-300 ${accent.card}`}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg ${accent.icon}`}
                      >
                        {quickLinkIcons[link.title]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white flex items-center gap-1">
                          {link.title}
                          <FaArrowRight
                            className={`text-[10px] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all ${accent.arrow}`}
                          />
                        </p>
                        <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                          {link.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes about-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-16px) rotate(180deg); }
        }
        .about-float {
          animation: about-float ease-in-out infinite;
        }
        .scrollbar-hide {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
