import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const CENTER_LINKS = [
  { label: 'product', id: 'product' },
  { label: 'features', id: 'features' },
  { label: 'how it works', id: 'how-it-works' },
  { label: 'about', id: 'about' },
];

export default function Navbar({
  studioUser,
  onOpenSignIn,
  onLaunchStudio,
  onNavigateSection,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#2b241d]/14 bg-[#f7f0e0]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#f7f0e0]/82 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* LEFT: Printed serif wordmark matching Urbanworks */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="group flex items-baseline gap-1.5 text-[#1c1a1f] transition-opacity hover:opacity-75"
          aria-label="STUDIOFLOW AI Home"
        >
          <span className="font-display text-[1.15rem] font-bold italic tracking-[-0.04em] text-[#1c1a1f]">
            studioflow
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#68625c]">
            ai
          </span>
        </a>

        {/* CENTER: Editorial lowercase links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {CENTER_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="text-[12.5px] font-medium lowercase tracking-[0.06em] text-[#524c40] transition-colors hover:text-[#1c1a1f] hover:underline hover:decoration-[0.08em] hover:underline-offset-[0.35em]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* RIGHT: Die-cut recessed paper pills */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSignIn}
            className="paper-pill hidden rounded-full px-4 py-1.5 text-[12px] font-medium lowercase tracking-[0.06em] text-[#1c1a1f] transition-all duration-150 md:inline-flex"
          >
            {studioUser ? studioUser : 'sign in'}
          </button>

          <button
            type="button"
            onClick={onLaunchStudio}
            className="hidden bg-[#1c1a1f] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#fffdf8] transition-colors hover:bg-[#3a3531] md:inline-flex"
          >
            Launch Studio
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="paper-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1c1a1f] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#2b241d]/16 bg-[#f7f0e0] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {CENTER_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className="border-b border-[#2b241d]/10 px-2 py-2.5 text-[14px] font-medium lowercase tracking-[0.06em] text-[#1c1a1f]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenSignIn();
                  }}
                  className="paper-pill rounded-full px-3 py-2.5 text-[12.5px] font-medium lowercase tracking-[0.06em] text-[#1c1a1f]"
                >
                  {studioUser ? studioUser : 'sign in'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onLaunchStudio();
                  }}
                  className="bg-[#1c1a1f] px-3 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#fffdf8]"
                >
                  Launch
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
