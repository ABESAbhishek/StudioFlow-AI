import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const STAGES = [
  {
    number: '01',
    title: 'Share Your Idea',
    description: 'Describe your music, film or creative project.',
  },
  {
    number: '02',
    title: 'Generate Your Direction',
    description: 'AI creates content ideas and marketing material based on your concept.',
  },
  {
    number: '03',
    title: 'Create. Refine. Release.',
    description: 'Customize your output and prepare your next creative release.',
  },
];

export default function HowItWorks() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 55%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      className="scroll-mt-16 bg-[#ebe3d2] px-3 py-8 sm:px-5 sm:py-12 lg:px-8"
    >
      <div className="book-spread relative mx-auto max-w-[1380px] overflow-hidden rounded-[16px] border border-[#2b241d]/18 px-5 py-12 sm:px-9 sm:py-16 lg:px-14 lg:py-20">
        <div className="mb-14 max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#766c5c]">
            How It Works
          </p>
          <h2 className="mt-3 font-display text-[2.6rem] font-bold leading-[1.0] tracking-[-0.05em] text-[#1c1a1f]/90 sm:text-[3.6rem]">
            From <em className="italic">idea</em> to impact.
          </h2>
        </div>

        {/* Scroll-linked printed rule timeline */}
        <div className="relative mb-10 hidden h-[2px] w-full bg-[#2b241d]/16 lg:block">
          <motion.div
            style={{ scaleX: lineScaleX, transformOrigin: '0% 50%' }}
            className="h-full w-full bg-[#1c1a1f]"
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
          {STAGES.map((stage, idx) => (
            <motion.div
              key={stage.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-[#2b241d]/18 pt-6 lg:border-t-0 lg:pt-0"
            >
              <div className="flex items-center gap-3">
                <span className="font-typed text-[13px] font-bold tracking-[0.12em] text-[#c96f4e]">
                  {stage.number}
                </span>
                <span className="h-px w-6 bg-[#2b241d]/30" />
              </div>

              <h3 className="mt-4 font-display text-[1.6rem] font-bold tracking-[-0.03em] text-[#1c1a1f]">
                {stage.title}
              </h3>

              <p className="mt-3 max-w-xs text-[15px] leading-[1.65] text-[#68625c]">
                {stage.description}
              </p>
            </motion.div>
          ))}
        </div>
        <div className="mt-14 flex items-center justify-between border-t border-[#2b241d]/14 pt-4 text-[11px] font-medium tracking-[0.08em] text-[#68625c]">
          <span>05</span>
          <span className="font-typed hidden uppercase tracking-[0.12em] sm:inline">A considered process</span>
          <span>06</span>
        </div>
      </div>
    </section>
  );
}
