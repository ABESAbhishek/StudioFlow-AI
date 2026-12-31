import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const pageVariants = {
  enter: (direction) => ({ opacity: 0.35, rotateY: direction > 0 ? -72 : 72, x: direction > 0 ? 42 : -42 }),
  center: { opacity: 1, rotateY: 0, x: 0 },
  exit: (direction) => ({ opacity: 0.4, rotateY: direction > 0 ? 68 : -68, x: direction > 0 ? -34 : 34 }),
};

export default function BookExperience({ pages, activeIndex, onNavigate, children }) {
  const page = pages[activeIndex];
  const direction = page.direction || 1;

  return (
    <main className="min-h-[calc(100vh-64px)] bg-[#e8dfce] px-2 pb-8 pt-3 sm:px-4 sm:pb-10 sm:pt-5 lg:px-8">
      <div className="bookcase relative mx-auto max-w-[1540px] px-1 pb-2 sm:px-5 sm:pb-4">
        <div aria-hidden="true" className="bookcase-cover absolute inset-0 translate-y-2 rounded-[18px] border border-[#968a74]/40 bg-[#cfc2aa] shadow-[0_25px_46px_-30px_rgba(43,36,29,0.6)]" />

        <div className="book-viewport relative overflow-hidden rounded-[16px] border border-[#2b241d]/20 bg-[#f7f0e0] shadow-[0_20px_42px_-24px_rgba(43,36,29,0.48)]">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={page.id}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 1800, transformOrigin: direction > 0 ? 'left center' : 'right center', backfaceVisibility: 'hidden' }}
              className="book-leaf min-h-[650px]"
            >
              {children}
            </motion.div>
          </AnimatePresence>

          <div aria-hidden="true" className="book-gutter pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-10 -translate-x-1/2 lg:block" />

          <nav aria-label="Book pages" className="book-index absolute right-3 top-5 z-30 hidden flex-col gap-2 lg:flex">
            {pages.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(index)}
                aria-current={index === activeIndex ? 'page' : undefined}
                aria-label={`Page ${String(index + 1).padStart(2, '0')}: ${item.label}`}
                className={`page-tab rounded-full border px-2.5 py-3 text-[9px] font-bold uppercase tracking-[0.1em] transition-all duration-200 ${
                  index === activeIndex
                    ? 'border-[#1c1a1f] bg-[#1c1a1f] text-[#fffdf8] shadow-md'
                    : 'border-[#2b241d]/20 bg-[#f3e6d4] text-[#524c40] hover:bg-[#fffdf8]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="book-controls absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#2b241d]/20 bg-[#f7f0e0]/90 p-1 shadow-md backdrop-blur-sm">
            <button
              type="button"
              onClick={() => onNavigate(Math.max(0, activeIndex - 1))}
              disabled={activeIndex === 0}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1c1a1f] transition-colors hover:bg-[#e9e0cc] disabled:opacity-35"
              aria-label="Turn to previous spread"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[74px] text-center font-typed text-[10px] font-bold uppercase tracking-[0.1em] text-[#524c40]">
              {String(activeIndex * 2 + 1).padStart(2, '0')} / {String(activeIndex * 2 + 2).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => onNavigate(Math.min(pages.length - 1, activeIndex + 1))}
              disabled={activeIndex === pages.length - 1}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1c1a1f] text-[#fffdf8] transition-colors hover:bg-[#3a3531] disabled:opacity-35"
              aria-label="Turn to next spread"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
