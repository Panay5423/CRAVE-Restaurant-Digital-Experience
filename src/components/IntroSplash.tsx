import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const IntroSplash: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    try {
      return !window.sessionStorage.getItem('crave_intro_seen');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem('crave_intro_seen', '1');
      } catch {
        // Ignore storage errors
      }
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="crave-splash"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-charcoal flex flex-col items-center justify-center pointer-events-none select-none"
        >
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold text-[clamp(4.5rem,14vw,10rem)] leading-none tracking-[-0.02em] text-cream uppercase"
            >
              CRAVE<span className="text-tomato">.</span>
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.45 }}
            className="mt-3 text-xs tracking-[0.26em] uppercase text-earth-light"
          >
            Good food. Great mood.
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 w-40 h-[2px] bg-tomato origin-left"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
