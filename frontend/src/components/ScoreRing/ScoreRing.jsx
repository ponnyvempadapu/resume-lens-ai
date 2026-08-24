import React from 'react';
import { motion } from 'framer-motion';

export const ScoreRing = ({ score = 82, size = 180, strokeWidth = 12 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreColor = (val) => {
    if (val >= 80) return '#34d399'; // Emerald
    if (val >= 65) return '#818cf8'; // Indigo
    if (val >= 50) return '#fbbf24'; // Amber
    return '#f87171'; // Rose
  };

  const currentColor = getScoreColor(score);

  return (
    <div className="relative inline-flex items-center justify-center font-sans">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Track Ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#27272a"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Score Ring */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={currentColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          strokeLinecap="round"
          fill="transparent"
          style={{
            filter: `drop-shadow(0px 0px 6px ${currentColor}60)`
          }}
        />
      </svg>
      {/* Center Score Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-4xl font-extrabold tracking-tight text-zinc-100 font-sans">
          {score}
        </span>
        <span className="text-[11px] font-medium text-zinc-400 uppercase tracking-wide">
          / 100 Health
        </span>
      </div>
    </div>
  );
};
