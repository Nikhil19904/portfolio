import React from "react";
import { SiLeetcode } from "react-icons/si";

const LeetCodeStats = ({ username }) => {
  return (
    <div className="w-full max-w-[320px] rounded-xl p-[1px] bg-gradient-to-br from-yellow-500/30 via-orange-500/20 to-yellow-600/30">
      <div className="rounded-xl bg-[#0d0820]/95 backdrop-blur-sm p-4 border border-white/5">
        <h2 className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-200 mb-3">
          <SiLeetcode className="text-yellow-400 text-lg" />
          LeetCode Stats
        </h2>
        <img
          src={`https://leetcard.jacoblin.cool/${username}?theme=dark&font=baloo&ext=heatmap`}
          alt={`${username} LeetCode stats`}
          className="w-full rounded-lg"
          loading="lazy"
        />
        <a
          href={`https://leetcode.com/u/${username}/`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 block text-center text-sm text-cyan-400 hover:text-cyan-300 transition-colors font-medium"
        >
          View Profile →
        </a>
      </div>
    </div>
  );
};

export default LeetCodeStats;
