import { lazy, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import LazyCanvas from './three/LazyCanvas';
import SceneFallback from './three/SceneFallback';

const HeroInstallation = lazy(() => import('./three/HeroInstallation'));

const EASE_PRINT = [0.22, 1, 0.36, 1];

const PILLARS = [
  {
    title: 'Idea Generator',
    tab: 'Ideas',
    className: 'pillar-peach text-[#1c1a1f]',
    target: 'idea-generator',
  },
  {
    title: 'Content Studio',
    tab: 'Content',
    className: 'pillar-slate text-[#1c1a1f]',
    target: 'content-studio',
  },
  {
    title: 'Release Toolkit',
    tab: 'Release',
    className: 'pillar-indigo text-[#1c1a1f]',
    target: 'release-toolkit',
  },
];

export default function Hero({ onStartCreating, onExploreStudio, onNavigateChapter }) {
  const sectionRef = useRef(null);
  const scrollProgressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    scrollProgressRef.current = latest;
  });

  const scrollToChapter = (id) => {
    if (onNavigateChapter) {
      onNavigateChapter(id);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#ebe3d2] px-3 pb-10 pt-4 sm:px-5 sm:pb-12 sm:pt-6 lg:px-8 lg:pb-14 lg:pt-7"
    >
      {/* Open Archival Book Spread matching Urbanworks */}
      <div className="book-spread relative mx-auto max-w-[1380px] overflow-hidden rounded-[16px] border border-[#2b241d]/18 px-5 pb-10 pt-7 sm:px-9 sm:pb-12 sm:pt-9 lg:px-14 lg:pb-12 lg:pt-11">
        {/* Top corner micro-marks */}
        <div className="mb-6 flex items-center justify-between border-b border-[#2b241d]/15 pb-3 text-[11px] font-medium lowercase tracking-[0.08em] text-[#524c40]">
          <span className="font-display text-[13px] font-bold italic tracking-[-0.03em] text-[#1c1a1f]">
            studioflow
          </span>
          <div className="flex items-center gap-3">
            <span className="font-typed hidden text-[9px] uppercase tracking-[0.12em] text-[#766c5c] sm:inline">Folio 01 / 09</span>
            <button
              type="button"
              onClick={onStartCreating}
              className="paper-pill rounded-full px-4 py-1 text-[11px] font-medium lowercase tracking-[0.08em] text-[#1c1a1f] transition-colors"
            >
              launch studio
            </button>
          </div>
        </div>

        {/* Two-Page Spread Content */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* PAGE 01 (LEFT): Expressive Serif Headline + Recessed Letterpress Well */}
          <div className="lg:col-span-6 lg:pr-4">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: EASE_PRINT }}
              className="font-display text-[2.85rem] font-bold leading-[0.98] tracking-[-0.055em] text-[#1c1a1f]/90 sm:text-[4.1rem] lg:text-[4.7rem]"
            >
              <em className="font-bold italic">Ideas,</em>
              <span className="block">made real.</span>
            </motion.h1>

            {/* Recessed cotton-paper intro card mirroring Urbanworks' page 01 well */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_PRINT }}
              className="paper-well mt-7 max-w-[30rem] rounded-[10px] p-5 sm:p-6"
            >
              <p className="text-[14.5px] leading-[1.52] text-[#1c1a1f]/90">
                Turn creative ideas into compelling content, cinematic campaigns and{' '}
                <strong className="font-bold">release-ready marketing</strong> with one
                intelligent creative studio.
              </p>
              <p className="mt-3.5 text-[14.5px] leading-[1.52] text-[#1c1a1f]/90">
                Built for <strong className="font-bold">independent musicians, filmmakers,</strong>{' '}
                and creative studios who care about thoughtful presentation and lasting craft.
              </p>
            </motion.div>

            {/* Sharp archival buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE_PRINT }}
              className="mt-7 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={onStartCreating}
                className="group inline-flex items-center gap-2 bg-[#1c1a1f] px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.11em] text-[#fffdf8] transition-colors hover:bg-[#3a3531]"
              >
                Start Creating
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onExploreStudio}
                className="text-[13.5px] font-medium text-[#1c1a1f] underline decoration-[0.08em] underline-offset-[0.3em] transition-opacity hover:opacity-65"
              >
                Explore the Studio
              </button>
            </motion.div>
          </div>

          {/* PAGE 02 (RIGHT): Signature Pastel Pillar Strips + Interactive 3D Installation */}
          <div className="lg:col-span-6 lg:pl-6">
            {/* Three tactile painted pillar cards echoing Urbanworks */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE_PRINT }}
              className="space-y-3"
            >
              {PILLARS.map((pillar) => (
                <button
                  key={pillar.target}
                  type="button"
                  onClick={() => scrollToChapter(pillar.target)}
                  className={`${pillar.className} group relative flex h-[68px] w-full items-center justify-between overflow-hidden rounded-[12px] px-5 text-left transition-transform duration-200 hover:-translate-y-0.5 sm:h-[76px]`}
                >
                  <span className="font-display text-[1.4rem] font-normal tracking-[-0.045em] text-[#1c1a1f]/90 sm:text-[1.75rem]">
                    {pillar.title}
                  </span>
                  <span className="paper-pill rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-[#1c1a1f]/80">
                    {pillar.tab}
                  </span>
                </button>
              ))}
            </motion.div>

            {/* Interactive Three.js Physical Studio Installation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.22, ease: EASE_PRINT }}
              className="relative mt-5 h-[290px] w-full sm:h-[340px] lg:h-[360px]"
            >
              <LazyCanvas
                eager
                camera={{ position: [0, 0.28, 6.75], fov: 35 }}
                className="h-full w-full cursor-grab active:cursor-grabbing"
                fallback={
                  <SceneFallback
                    label="Interactive 3D Vinyl Installation"
                    variant="vinyl"
                  />
                }
              >
                <HeroInstallation scrollProgress={scrollProgressRef} />
              </LazyCanvas>
            </motion.div>
          </div>
        </div>

        {/* Giant bridging printed display phrase spanning the bottom of the spread */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE_PRINT }}
          className="pointer-events-none mt-4 select-none text-center font-display text-[3.1rem] font-bold leading-[0.9] tracking-[-0.06em] text-[#1c1a1f]/85 sm:text-[5rem] lg:mt-2 lg:text-[6.6rem]"
        >
          Worth watching.
        </motion.p>

        {/* Bottom Monograph Page Numbers */}
        <div className="mt-5 flex items-center justify-between text-[11px] font-medium tracking-[0.08em] text-[#68625c]">
          <span>01</span>
          <span className="hidden text-[10.5px] uppercase tracking-[0.14em] text-[#766c5c] sm:inline">
            Move cursor to inspect · Scroll to turn spread
          </span>
          <span>02</span>
        </div>
      </div>
    </section>
  );
}
