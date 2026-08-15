'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] } }}
          className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-[#0A0A0A]"
        >
          {/* Subtle radial glow */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-[400px] w-[400px] rounded-full bg-gold/[0.08] blur-[120px]" />
          </div>

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative text-center"
          >
            {/* Logo mark */}
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-amber-400 text-2xl font-bold text-[#0A0A0A] shadow-gold">
              A
            </div>

            <div className="text-2xl font-semibold tracking-[-0.05em] text-white sm:text-3xl">
              Anuj Bishnoi
            </div>
            <div className="mt-2.5 text-[10px] uppercase tracking-[0.4em] text-white/35">
              Full Stack Developer
            </div>

            {/* Loading bar */}
            <div className="mx-auto mt-8 h-[2px] w-24 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ delay: 0.2, duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
                className="h-full w-full bg-gradient-to-r from-gold to-amber-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
