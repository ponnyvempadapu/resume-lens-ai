import React from 'react';
import { motion } from 'framer-motion';

export const ScanningBeam = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
      {/* Monochrome Silver Pulse Line */}
      <motion.div
        className="w-full h-0.5 bg-gradient-to-r from-transparent via-zinc-100 to-transparent shadow-[0_0_20px_#ffffff]"
        animate={{
          top: ['0%', '100%', '0%'],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ position: 'absolute' }}
      />
      <motion.div
        className="w-full h-24 bg-gradient-to-b from-white/10 to-transparent"
        animate={{
          top: ['-10%', '90%', '-10%'],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ position: 'absolute' }}
      />
    </div>
  );
};
