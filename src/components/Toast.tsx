import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Toast: React.FC = () => {
  const { toastMessage, dismissToast, openDrawer } = useCart();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-[80] bg-charcoal border border-charcoal-border text-cream shadow-2xl px-4 py-3 flex items-center gap-4 max-w-[92vw]"
          role="status"
          aria-live="polite"
        >
          <span className="flex items-center justify-center w-6 h-6 bg-tomato text-cream shrink-0">
            <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
          </span>
          <span className="text-sm font-medium truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openDrawer();
            }}
            className="text-xs font-semibold uppercase tracking-wider text-tomato hover:text-cream transition-colors whitespace-nowrap cursor-pointer"
          >
            View Bag
          </button>
          <button
            type="button"
            onClick={dismissToast}
            className="text-earth-light hover:text-cream transition-colors cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
