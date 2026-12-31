import { lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import LazyCanvas from './three/LazyCanvas';
import SceneFallback from './three/SceneFallback';

const ClosingInstallationScene = lazy(() =>
  import('./three/ShowcaseScenes').then((m) => ({ default: m.ClosingInstallationScene }))
);

export default function ClosingShowcase({ onLaunchStudio }) {
  return (
    <section className="relative overflow-x-clip bg-[#ebe3d2] px-3 py-8 sm:px-5 sm:py-12 lg:px-8">
      <div className="book-spread relative mx-auto max-w-[1380px] overflow-hidden rounded-[16px] border border-[#2b241d]/18 px-5 py-10 sm:px-9 sm:py-14 lg:px-14 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#766c5c]">
              Next Release — Folio 09
            </p>
            <h2 className="mt-3 font-display text-[2.7rem] font-bold leading-[0.98] tracking-[-0.055em] text-[#1c1a1f]/90 sm:text-[3.9rem] lg:text-[4.6rem]">
              Have an <em className="italic">idea?</em>
              <span className="block">Let&rsquo;s give it a release.</span>
            </h2>
            <p className="mt-5 max-w-md text-[16px] leading-[1.65] text-[#68625c]">
              Your next creative direction starts here.
            </p>

            <button
              type="button"
              onClick={onLaunchStudio}
              className="group mt-9 inline-flex items-center gap-2 bg-[#1c1a1f] px-7 py-4 text-[12px] font-bold uppercase tracking-[0.12em] text-[#fffdf8] transition-colors hover:bg-[#3a3531]"
            >
              Launch STUDIOFLOW AI
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>

          <div className="lg:col-span-5">
            <div className="h-[300px] w-full sm:h-[360px] lg:h-[400px]">
              <LazyCanvas
                camera={{ position: [0, 0.12, 6.4], fov: 38 }}
                className="h-full w-full"
                fallback={
                  <SceneFallback label="STUDIOFLOW Vinyl Pressing" variant="vinyl" />
                }
              >
                <ClosingInstallationScene />
              </LazyCanvas>
            </div>
          </div>
        </div>
        <div className="mt-10 flex items-center justify-between border-t border-[#2b241d]/14 pt-4 text-[11px] font-medium tracking-[0.08em] text-[#68625c]">
          <span>11</span>
          <span className="font-typed hidden uppercase tracking-[0.12em] sm:inline">The next release</span>
          <span>12</span>
        </div>
      </div>
    </section>
  );
}
