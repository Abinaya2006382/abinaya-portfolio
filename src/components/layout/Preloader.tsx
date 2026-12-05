import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.sessionStorage.getItem('as_preloader_seen');
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
      window.sessionStorage.setItem('as_preloader_seen', '1');
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [visible]);

  const dismiss = () => {
    setVisible(false);
    window.sessionStorage.setItem('as_preloader_seen', '1');
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050816] text-white"
          aria-label="Loading portfolio"
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-violet-500/40 bg-violet-950/30 shadow-[0_0_50px_rgba(124,58,237,0.35)]"
            >
              <span className="font-display text-3xl font-bold tracking-wider gradient-text">AS</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: 'easeInOut' }}
                className="absolute -bottom-3 left-2 right-2 h-0.5 origin-left rounded-full bg-gradient-to-r from-violet-500 via-purple-400 to-sky-400"
              />
            </motion.div>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-7 font-mono text-xs tracking-[0.26em] text-violet-300/80 uppercase"
          >
            Beyond a Resume. A Story of Building.
          </motion.p>
          <button
            type="button"
            onClick={dismiss}
            className="mt-6 text-xs text-slate-500 underline-offset-4 hover:text-slate-300 hover:underline"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
