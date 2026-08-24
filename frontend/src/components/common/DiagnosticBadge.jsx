import React from 'react';

export const DiagnosticBadge = ({ level = 'HIGH', text, className = '' }) => {
  const styles = {
    HIGH: 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold border-zinc-800 dark:border-zinc-200',
    MEDIUM: 'bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 font-semibold border-zinc-300 dark:border-zinc-700',
    LOW: 'bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400 font-normal border-zinc-200 dark:border-zinc-800',
    OK: 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold border-zinc-800 dark:border-zinc-200',
    CYAN: 'bg-zinc-800 text-zinc-100 dark:bg-zinc-800 dark:text-zinc-100 border-zinc-700',
    INDIGO: 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 border-zinc-800'
  };

  const currentStyle = styles[level] || styles.LOW;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono tracking-wide border ${currentStyle} ${className}`}>
      {text || level}
    </span>
  );
};
