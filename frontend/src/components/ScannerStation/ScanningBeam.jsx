import React from 'react';
import { motion } from 'framer-motion';

export const ScanningBeam = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
      {/* Animated Minimalist Indigo Beam */}
      <motion.div
        className="w-full h-0.5 bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_20px_#6366f1]"
        animate={{
          top: ['0%', '100%', '0%'],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ position: 'absolute' }}
      />
      <motion.div
        className="w-full h-20 bg-gradient-to-b from-indigo-500/10 to-transparent"
        animate={{
          top: ['-10%', '90%', '-10%'],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ position: 'absolute' }}
      />
    </div>
  );
};
