import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('ultima_splash_seen');
    return !prefersReduced && !seen;
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }
    const timer = setTimeout(() => {
      sessionStorage.setItem('ultima_splash_seen', 'true');
      setVisible(false);
      onComplete?.();
    }, 1750);

    return () => clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050522] text-[#F7F7F9] blueprint-grid-dark"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center">
            {/* Architectural Blueprint SVG drawing building outline -> U monogram */}
            <svg
              viewBox="0 0 120 120"
              className="w-24 h-24 md:w-28 md:h-28 mb-6"
              fill="none"
            >
              <motion.path
                d="M25 95 V30 L60 15 L95 30 V95"
                stroke="#C9A66B"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              />
              <motion.path
                d="M38 38 V72 C38 84 48 92 60 92 C72 92 82 84 82 72 V38"
                stroke="#C9A66B"
                strokeWidth="2.5"
                strokeLinecap="square"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.35, ease: 'easeInOut' }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="text-center"
            >
              <p className="font-editorial text-2xl md:text-3xl tracking-[0.28em] text-[#F7F7F9] uppercase">
                ULTIMA BUILDERS
              </p>
              <div className="w-16 h-px bg-[#C9A66B] mx-auto my-3" />
              <p className="font-nav text-xs md:text-sm tracking-[0.2em] text-[#C9A66B] uppercase">
                Building Dreams. Delivering Promises.
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
