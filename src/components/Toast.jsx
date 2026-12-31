import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  const icons = {
    success: <Check className="h-3.5 w-3.5 text-[#fffdf8]" />,
    error: <AlertCircle className="h-3.5 w-3.5 text-[#fffdf8]" />,
    info: <Info className="h-3.5 w-3.5 text-[#fffdf8]" />,
  };

  const badgeColors = {
    success: 'bg-[#7f8f5a]',
    error: 'bg-[#a33b2e]',
    info: 'bg-[#1c1a1f]',
  };

  return (
    <div
      className="pointer-events-none fixed bottom-5 left-1/2 z-50 flex w-full max-w-sm -translate-x-1/2 justify-center px-4 sm:bottom-6 sm:left-auto sm:right-6 sm:w-auto sm:max-w-md sm:translate-x-0 sm:px-0"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-3 border border-[#1c1a1f] bg-[#fffdf8] py-2 pl-2.5 pr-3 shadow-[0_14px_34px_-12px_rgba(28,26,31,0.28)]"
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                badgeColors[toast.type] || badgeColors.success
              }`}
            >
              {icons[toast.type] || icons.success}
            </span>
            <p className="font-typed text-[12.5px] font-bold text-[#1c1a1f]">{toast.message}</p>
            <button
              type="button"
              onClick={onDismiss}
              className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-[#68625c] hover:bg-[#f7f0e0] hover:text-[#1c1a1f]"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
