import React from "react";
import { motion } from "framer-motion";
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNode, FaDatabase, FaGithub, FaPython, FaDocker, FaCode 
} from "react-icons/fa";
import { 
  SiMongodb, SiExpress, SiTailwindcss, SiBootstrap, SiKotlin, SiPostman, SiNetlify, SiVercel, SiIntellijidea 
} from "react-icons/si";

const Skills = () => {
  const skills = [
    { name: "HTML", level: 90, icon: <FaHtml5 className="text-orange-500" /> },
    { name: "CSS", level: 85, icon: <FaCss3Alt className="text-blue-500" /> },
    { name: "JavaScript", level: 75, icon: <FaJs className="text-yellow-400" /> },
    { name: "React.js", level: 70, icon: <FaReact className="text-cyan-400" /> },
    { name: "Node.js", level: 65, icon: <FaNode className="text-green-500" /> },
    { name: "Express.js", level: 65, icon: <SiExpress className="text-gray-700" /> },
    { name: "MySQL", level: 60, icon: <FaDatabase className="text-blue-700" /> },
    { name: "MongoDB", level: 50, icon: <SiMongodb className="text-green-600" /> },
    { name: "Git/GitHub", level: 70, icon: <FaGithub className="text-black" /> },
    { name: "Tailwind CSS", level: 75, icon: <SiTailwindcss className="text-sky-400" /> },
    { name: "Python", level: 80, icon: <FaPython className="text-blue-600" /> },
    { name: "Bootstrap", level: 80, icon: <SiBootstrap className="text-purple-600" /> },
    { name: "Kotlin", level: 60, icon: <SiKotlin className="text-purple-400" /> },
    { name: "REST API", level: 70, icon: <FaCode className="text-gray-700" /> },
    { name: "Postman", level: 75, icon: <SiPostman className="text-orange-500" /> },
    { name: "Netlify", level: 70, icon: <SiNetlify className="text-green-500" /> },
    { name: "Vercel", level: 70, icon: <SiVercel className="text-gray-800" /> },
    { name: "IntelliJ", level: 80, icon: <SiIntellijidea className="text-red-600" /> },
    { name: "Docker", level: 65, icon: <FaDocker className="text-blue-500" /> },
    { name: "VS Code", level: 90, icon: <FaCode className="text-blue-600" /> },
  ];

  return (
    <div className="relative min-h-screen py-14 px-6 overflow-hidden bg-[#0b0120]">
      
      {/* Animated Background Blobs */}
      <span className="absolute top-0 left-1/4 w-72 h-72 bg-purple-400 rounded-full opacity-30 filter blur-3xl animate-blob"></span>
      <span className="absolute top-20 right-1/4 w-72 h-72 bg-pink-400 rounded-full opacity-20 filter blur-3xl animate-blob animation-delay-2000"></span>
      <span className="absolute bottom-10 left-1/3 w-72 h-72 bg-cyan-400 rounded-full opacity-20 filter blur-3xl animate-blob animation-delay-4000"></span>

      {/* Neon Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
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

      {/* Section Heading */}
      <motion.h2
  className="text-5xl md:text-5xl font-extrabold text-center mb-16 tracking-tight"
  initial={{ opacity: 0, y: -40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  {" "}
  <span className="bg-gradient-to-r from-green-400 via-blue-500 to-blue-500 bg-clip-text text-transparent">
    My Skills
  </span>
  <div className="w-32 h-1 mx-auto mt-4 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full shadow-[0_0_25px_rgba(236,72,153,0.8)]" />
</motion.h2>


      {/* Skills Grid */}
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 z-10">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-[3px] rounded-2xl shadow-[0_0_20px_rgba(236,72,153,0.5)]"
            style={{
              background: "linear-gradient(90deg, #06b6d4, #8b5cf6, #ec4899, #f59e0b, #06b6d4)",
              backgroundSize: "300% 300%",
              animation: "borderGradient 10s ease infinite",
            }}
          >
            {/* Glassy Inner Card */}
            <div className="bg-[#0d0128]/80 backdrop-blur-lg shadow-xl rounded-2xl p-6 border border-white/10 flex flex-col">
              <motion.div
                whileHover={{ rotate: 15, scale: 1.2 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                className="flex items-center gap-4 mb-4"
              >
                <span className="text-4xl">{skill.icon}</span>
                <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
              </motion.div>

              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <motion.div
                  className="h-3 rounded-full bg-[linear-gradient(90deg,#f43f5e,#f59e0b,#22d3ee,#818cf8,#a78bfa)] bg-[length:300%_100%]"
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  style={{ backgroundSize: "300% 100%", animation: "rainbow 3s linear infinite" }}
                />
              </div>
              <p className="text-sm text-gray-300 mt-2">Proficiency: {skill.level}%</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Keyframe Animations */}
      <style>{`
        @keyframes rainbow {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 0%; }
          100% { background-position: 0% 0%; }
        }
        @keyframes borderGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob { animation: blob 8s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
};

export default Skills;
