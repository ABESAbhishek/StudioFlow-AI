import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const EASE_PRINT = [0.22, 1, 0.36, 1];

export default function EditorialIntro() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const driftRight = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="scroll-mt-16 overflow-x-clip bg-[#ebe3d2] px-3 py-8 sm:px-5 sm:py-12 lg:px-8"
    >
      <div className="book-spread relative mx-auto max-w-[1380px] overflow-hidden rounded-[16px] border border-[#2b241d]/18 px-5 py-10 sm:px-9 sm:py-14 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease: EASE_PRINT }}
              className="mb-6 text-[11px] font-bold uppercase tracking-[0.18em] text-[#766c5c]"
            >
              Studio Manifesto — Folio 03
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EASE_PRINT }}
              className="font-display text-[2.9rem] font-bold leading-[0.95] tracking-[-0.055em] text-[#1c1a1f]/88 sm:text-[4.4rem] lg:text-[5.5rem]"
            >
              <em className="italic">Good ideas</em> deserve
              <motion.span style={{ x: driftRight }} className="block">
                to go further.
              </motion.span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_PRINT }}
            className="paper-well rounded-[10px] p-6 lg:col-span-4"
          >
            <p className="text-[15px] leading-[1.6] text-[#1c1a1f]/90">
              From a rough concept to a release-ready campaign,{' '}
              <strong className="font-bold">STUDIOFLOW AI</strong> helps independent
              creators shape ideas into something people want to experience.
            </p>
          </motion.div>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-[#2b241d]/14 pt-4 text-[11px] font-medium tracking-[0.08em] text-[#68625c]">
          <span>03</span>
          <span className="font-typed hidden uppercase tracking-[0.12em] sm:inline">Studio Manifesto</span>
          <span>04</span>
        </div>
      </div>
    </section>
  );
}
