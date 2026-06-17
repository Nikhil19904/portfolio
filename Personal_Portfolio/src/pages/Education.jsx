import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const educationList = [
  {
    id: 1,
    institute: "Maharaja Agrasen Institute of Technology (MAIT), Delhi",
    degree: "B.Tech in Information Technology",
    duration: "Dec 2021 – July 2025",
    grade: "7.5 CGPA",
    image: "/images/mait.jpg",
  },
  {
    id: 2,
    institute: "M.R.L Senior Secondary School, Delhi",
    degree: "Senior Secondary (12th)",
    duration: "May 2017 – July 2021",
    grade: "70.6%",
    image: "/images/mrl.jpg",
  },
  {
    id: 3,
    institute: "Goldy Modern Girls Higher Secondary School, Ghaziabad",
    degree: "Primary Education",
    duration: "April 2007 – March 2013",
    grade: "86%",
    image: "/images/school.jpg",
  },
];

const Education = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#02000a] via-[#0b0120] to-[#14003a] py-24 px-6 flex flex-col items-center text-white">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-purple-700/25 blur-[180px] rounded-full animate-pulse" />
      <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-cyan-500/25 blur-[200px] rounded-full animate-pulse" />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-cyan-400/20 rounded-full blur-sm"
            style={{
              width: Math.random() * 6 + "px",
              height: Math.random() * 6 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              animation: `float ${Math.random() * 10 + 8}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      {/* Title */}
      <motion.h1
        className="text-5xl font-extrabold text-center mb-16 tracking-tight"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        My{" "}
        <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Education Journey
        </span>
        <div className="w-32 h-1 mx-auto mt-4 bg-gradient-to-r from-cyan-400 to-pink-500 rounded-full shadow-[0_0_25px_rgba(236,72,153,0.8)]" />
      </motion.h1>

      {/* Timeline & Cards */}
      <div className="relative max-w-6xl w-full mt-12 flex">
        {/* Left Timeline */}
        <div className="relative w-12 flex flex-col items-center">
          {/* Neon Vertical Line */}
          <div className="absolute left-5 top-0 w-[3px] h-full bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500 shadow-[0_0_25px_rgba(168,85,247,0.5)]"></div>

          {/* Timeline Dots connected to cards */}
          {educationList.map((_, idx) => (
            <div
              key={idx}
              className="w-6 h-6 rounded-full border-4 border-[#0b0120] bg-gradient-to-br from-cyan-400 to-pink-500 shadow-[0_0_25px_rgba(236,72,153,0.8)] -translate-y-1/2 z-10"
              style={{
                marginTop: idx === 0 ? "0" : "6rem", // spacing between dots matches card height
              }}
            />
          ))}
        </div>

        {/* Cards */}
        <div className="flex-1 flex flex-col space-y-16 ml-16">
          {educationList.map((edu) => (
            <motion.div
              key={edu.id}
              className="relative w-full"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                whileHover={{
                  scale: 1.05,
                  rotateY: 6,
                  rotateX: -3,
                  boxShadow:
                    "0 25px 60px rgba(59,130,246,0.4), 0 0 50px rgba(236,72,153,0.6)",
                }}
                transition={{ type: "spring", stiffness: 250, damping: 15 }}
                className="relative bg-[#0d0128]/80 backdrop-blur-2xl border border-white/10 overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.3)] w-full"
              >
                {/* Glow Border */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-purple-500/20 to-pink-500/20 blur-md opacity-70"></div>

                <div className="relative z-10 flex flex-col sm:flex-row">
                  {/* Image */}
                  <div className="sm:w-1/3">
                    <img
                      src={edu.image}
                      alt={edu.institute}
                      className="h-48 sm:h-full w-full object-cover"
                    />
                  </div>

                  {/* Text */}
                  <div className="flex-1 p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/30 to-pink-500/30 flex items-center justify-center text-cyan-400 shadow-inner border border-white/10">
                        <GraduationCap size={22} />
                      </div>
                      <div className="ml-3">
                        <h2 className="text-lg font-semibold text-white">
                          {edu.institute}
                        </h2>
                        <p className="text-sm text-purple-300 font-medium">
                          {edu.degree}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-gray-400 mb-2 italic">
                      {edu.duration}
                    </p>
                    <p className="text-sm text-gray-300">
                      Grade:{" "}
                      <span className="font-semibold text-pink-400">
                        {edu.grade}
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0b0120] via-transparent to-transparent"></div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
      `}</style>
    </div>
  );
};

export default Education;
