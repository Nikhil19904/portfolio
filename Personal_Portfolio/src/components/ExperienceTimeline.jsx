import React from "react";
import { motion } from "framer-motion";
import ExperienceCard from "./ExperienceCard";

const ExperienceTimeline = ({ experiences, selected, onOpen }) => (
  <div className="relative max-w-6xl w-full">
    <div className="absolute left-1/2 transform -translate-x-1/2 w-[3px] bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500 animate-pulse h-full rounded-full shadow-[0_0_20px_rgba(168,85,247,0.8)]" />

    {experiences.map((exp, index) => (
      <motion.div
        key={exp.id}
        className={`relative flex flex-col md:flex-row items-center ${
          index % 2 === 0 ? "md:flex-row-reverse" : ""
        } mb-24`}
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: index * 0.2 }}
      >
        <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-full border-4 border-[#050510] shadow-[0_0_25px_rgba(59,130,246,0.7)] animate-ping-slow" />

        <ExperienceCard
          exp={exp}
          selected={selected}
          onOpen={onOpen}
          enableLayoutId
          className={`md:w-[45%] ${
            index % 2 === 0
              ? "md:ml-auto md:mr-10 mt-10 md:mt-0"
              : "md:mr-auto md:ml-10 mt-10 md:mt-0"
          }`}
        />
      </motion.div>
    ))}
  </div>
);

export default ExperienceTimeline;
