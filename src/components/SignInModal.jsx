import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ShieldCheck } from 'lucide-react';

export default function SignInModal({ isOpen, onClose, studioUser, onSaveStudioUser, onLaunchStudio }) {
  const [name, setName] = useState(studioUser || '');

  useEffect(() => {
    setName(studioUser || '');
  }, [studioUser, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveStudioUser(name.trim());
    onClose();
    onLaunchStudio();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="signin-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1c1a1f]/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md border border-[#1c1a1f] bg-[#f7f0e0] p-6 shadow-[0_24px_60px_-20px_rgba(28,26,31,0.38)] sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              className="paper-pill absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#1c1a1f]"
              aria-label="Close sign in dialog"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-typed text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#c96f4e]">
              Studio Access
            </p>
            <h2
              id="signin-modal-title"
              className="mt-1.5 font-display text-[1.7rem] font-bold tracking-[-0.035em] text-[#1c1a1f]"
            >
              No account <em className="italic">required</em>
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#68625c]">
              STUDIOFLOW AI runs directly in your browser with local persistence for saved
              release kits. Optionally set a studio name for this session.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="studio-display-name"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.1em] text-[#524c40]"
                >
                  Creator or Studio Name
                </label>
                <input
                  id="studio-display-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={32}
                  placeholder="e.g. Harborline Sound"
                  className="font-typed w-full border-b border-[#1c1a1f]/40 bg-transparent px-1 py-2 text-[14px] font-bold text-[#1c1a1f] placeholder:font-normal placeholder:text-[#9c9381] focus:border-[#1c1a1f] focus:outline-none"
                />
              </div>

              <div className="paper-well flex items-start gap-2 rounded-[8px] p-3 text-[12px] text-[#68625c]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#c96f4e]" />
                <span>
                  Stored only in localStorage. Gemini API keys stay strictly on the server.
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                {studioUser && (
                  <button
                    type="button"
                    onClick={() => {
                      onSaveStudioUser('');
                      onClose();
                    }}
                    className="px-3 py-2 text-[12.5px] font-medium text-[#68625c] hover:text-[#1c1a1f]"
                  >
                    Clear name
                  </button>
                )}
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#1c1a1f] px-5 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#fffdf8] transition-colors hover:bg-[#3a3531]"
                >
                  Enter Studio
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
