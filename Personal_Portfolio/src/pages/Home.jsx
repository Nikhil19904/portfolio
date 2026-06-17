import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaDownload,
  FaArrowRight,
  FaCode,
} from "react-icons/fa";
import { SiLeetcode, SiGeeksforgeeks, SiHackerrank } from "react-icons/si";
import LeetCodeStats from "../components/LeetCodeStats";
import { profile } from "../data/about";
import { codingProfiles } from "../data/home";

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/Nikhil19904", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/nikhil19904/", label: "LinkedIn" },
  { icon: SiLeetcode, href: "https://leetcode.com/u/Nikhil_19904/", label: "LeetCode" },
  { icon: FaInstagram, href: "https://www.instagram.com/chauhannikhil002/", label: "Instagram" },
];

const profileIcons = {
  LeetCode: SiLeetcode,
  GeeksforGeeks: SiGeeksforgeeks,
  HackerRank: SiHackerrank,
  Codolio: FaCode,
};

const Home = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0120] text-white">
      <div className="absolute top-20 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl p-[1px] bg-gradient-to-r from-cyan-500/40 via-purple-500/30 to-pink-500/40 shadow-xl shadow-purple-900/20"
        >
          <div className="rounded-2xl bg-[#12082a]/90 backdrop-blur-md p-6 sm:p-8 lg:p-10 border border-white/5">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
              <motion.div
                className="relative shrink-0"
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 260 }}
              >
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-cyan-400/50 to-purple-500/50 blur-md opacity-70" />
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl object-cover border-2 border-white/15"
                />
              </motion.div>

              <div className="flex-1 text-center lg:text-left">
                <span className="inline-block mb-3 px-3 py-1 text-xs font-medium rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
                  Available for opportunities
                </span>

                <p className="text-slate-400 text-sm mb-1">Hello, I&apos;m</p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                  <span className="bg-gradient-to-r from-white via-cyan-100 to-purple-200 bg-clip-text text-transparent">
                    {profile.name}
                  </span>
                </h1>
                <p className="text-cyan-400 font-semibold mb-3">{profile.tagline}</p>

                <p className="text-slate-300 text-sm sm:text-base mb-2 min-h-[1.5rem]">
                  <Typewriter
                    words={[
                      "I build web applications",
                      "I work with React & Node.js",
                      "I love clean UI",
                    ]}
                    loop
                    cursor
                    cursorStyle="|"
                    typeSpeed={70}
                    deleteSpeed={50}
                    delaySpeed={2000}
                  />
                </p>
                <p className="text-slate-400 text-sm sm:text-base max-w-xl mb-6 leading-relaxed mx-auto lg:mx-0">
                  {profile.headline}
                </p>

                <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-6">
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-90 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-cyan-500/20 transition-opacity"
                  >
                    View Projects <FaArrowRight className="text-xs" />
                  </Link>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                  >
                    <FaDownload className="text-xs" /> Resume
                  </a>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 border border-purple-500/40 text-purple-200 hover:bg-purple-500/10 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                  >
                    About me
                  </Link>
                </div>

                <div className="flex gap-3 justify-center lg:justify-start">
                  {socialLinks.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 hover:scale-110 transition-all text-lg"
                    >
                      <Icon />
                    </a>
                  ))}
                </div>
              </div>

              <div className="w-full lg:w-auto flex justify-center shrink-0">
                <LeetCodeStats username="Nikhil_19904" />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mt-12"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest">
              Coding Profiles
            </p>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {codingProfiles.map((site) => {
              const Icon = profileIcons[site.name] || FaCode;
              return (
                <a
                  key={site.name}
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm hover:border-cyan-400/40 hover:text-cyan-200 hover:bg-cyan-500/5 transition-all"
                >
                  <Icon className="text-base text-cyan-400/80" />
                  {site.name}
                </a>
              );
            })}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Home;
