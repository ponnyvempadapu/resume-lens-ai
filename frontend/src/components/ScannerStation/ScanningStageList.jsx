import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Circle } from 'lucide-react';

export const ScanningStageList = ({ stages, currentStageIndex }) => {
  return (
    <div className="space-y-2.5 font-sans text-xs w-full max-w-sm mx-auto">
      {stages.map((stageLabel, idx) => {
        const isDone = idx < currentStageIndex;
        const isCurrent = idx === currentStageIndex;

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04 }}
            className={`flex items-center justify-between px-4 py-2.5 rounded-full border transition-all duration-300 ${
              isDone
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 border-zinc-700 font-medium'
                : isCurrent
                ? 'bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-white border-zinc-400 dark:border-zinc-500 font-bold shadow-silver-glow'
                : 'bg-zinc-100/50 dark:bg-zinc-900/40 border-zinc-200 dark:border-zinc-800 text-zinc-400'
            }`}
          >
            <div className="flex items-center gap-3">
              {isDone ? (
                <CheckCircle2 className="w-4 h-4 text-white dark:text-zinc-900" />
              ) : isCurrent ? (
                <Loader2 className="w-4 h-4 text-zinc-900 dark:text-white animate-spin" />
              ) : (
                <Circle className="w-4 h-4 text-zinc-400" />
              )}
              <span>{stageLabel}</span>
            </div>

            <span className="text-[10px] font-mono opacity-80">
              {isDone ? 'DONE' : isCurrent ? 'SCANNING' : 'WAIT'}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};
