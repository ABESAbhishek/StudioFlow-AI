import { motion } from 'framer-motion';

const CATEGORIES = [
  'Independent Musicians',
  'Music Producers',
  'Filmmakers',
  'Creative Studios',
];

export default function CreatorCategories() {
  return (
    <section className="border-b border-[#2b241d]/14 bg-[#f3e6d4]/55 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <p className="mb-8 text-[11px] font-bold uppercase tracking-[0.2em] text-[#68625c]">
          BUILT FOR PEOPLE WHO MAKE THINGS
        </p>

        <div className="grid grid-cols-1 divide-y divide-[#2b241d]/16 border-y border-[#2b241d]/18 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`group flex items-center justify-between py-6 transition-colors sm:py-8 ${
                index % 2 === 1 ? 'sm:border-l sm:border-[#2b241d]/16 sm:pl-6' : ''
              } ${
                index >= 2 ? 'sm:border-t sm:border-[#2b241d]/16 lg:border-t-0' : ''
              } ${
                index > 0 ? 'lg:border-l lg:border-[#2b241d]/16 lg:pl-7' : 'lg:pr-6'
              }`}
            >
              <span className="font-display text-[1.3rem] font-normal italic tracking-[-0.03em] text-[#1c1a1f]/90 transition-colors group-hover:text-[#c96f4e] sm:text-[1.45rem]">
                {category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
