import React from 'react';
import { motion } from 'framer-motion';

export const ScoreRing = ({ score = 82, size = 180, strokeWidth = 12 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center font-sans">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Track Ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="stroke-zinc-300 dark:stroke-zinc-800"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Monochrome Score Ring */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="stroke-zinc-900 dark:stroke-zinc-100"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          strokeLinecap="round"
          fill="transparent"
        />
      </svg>
      {/* Center Score Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-4xl font-extrabold tracking-tight font-sans text-zinc-900 dark:text-zinc-100">
          {score}
        </span>
        <span className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
          / 100 Health
        </span>
      </div>
    </div>
  );
};
