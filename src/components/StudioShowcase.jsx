import { lazy } from 'react';
import { motion } from 'framer-motion';
import LazyCanvas from './three/LazyCanvas';
import SceneFallback from './three/SceneFallback';

const IdeaGeneratorScene = lazy(() =>
  import('./three/ShowcaseScenes').then((m) => ({ default: m.IdeaGeneratorScene }))
);
const ContentStudioScene = lazy(() =>
  import('./three/ShowcaseScenes').then((m) => ({ default: m.ContentStudioScene }))
);
const ReleaseToolkitScene = lazy(() =>
  import('./three/ShowcaseScenes').then((m) => ({ default: m.ReleaseToolkitScene }))
);

const EASE_PRINT = [0.22, 1, 0.36, 1];

const CHAPTERS = [
  {
    id: 'idea-generator',
    index: '05',
    eyebrow: 'IDEA GENERATOR',
    title: 'Start with a thought. Find a direction.',
    description:
      'Explore creative directions, campaign concepts and content ideas from a simple starting point.',
    details: ['Angle & framing cues', 'Format-aware tone', 'Editorial positioning'],
    Scene: IdeaGeneratorScene,
    fallbackVariant: 'cards',
    camera: { position: [0, 0.25, 5.4], fov: 36 },
    reverse: false,
    wash: 'bg-[#f3e6d4]/55',
    accent: 'bg-[#c96f4e]',
  },
  {
    id: 'content-studio',
    index: '06',
    eyebrow: 'CONTENT STUDIO',
    title: 'Give your work a voice.',
    description:
      "Create YouTube titles, descriptions, hashtags and thumbnail concepts that capture your project's identity.",
    details: ['Five distinct titles', 'Publish-ready copy', 'Twelve niche hashtags'],
    Scene: ContentStudioScene,
    fallbackVariant: 'cards',
    camera: { position: [0, 0.15, 5.5], fov: 36 },
    reverse: true,
    wash: 'bg-[#d9e1e2]/45',
    accent: 'bg-[#6f8fa0]',
  },
  {
    id: 'release-toolkit',
    index: '07',
    eyebrow: 'RELEASE TOOLKIT',
    title: 'Bring every detail together.',
    description:
      'Organize your creative direction and prepare your next release with a clearer marketing workflow.',
    details: ['Local kit library', 'One-click TXT export', 'Instant clipboard copy'],
    Scene: ReleaseToolkitScene,
    fallbackVariant: 'vinyl',
    camera: { position: [0, 0.35, 5.6], fov: 36 },
    reverse: false,
    wash: 'bg-[#e6dfd1]/75',
    accent: 'bg-[#17213a]',
  },
];

export default function StudioShowcase({ onLaunchStudio, chapterIndex = null }) {
  const visibleChapters = chapterIndex === null ? CHAPTERS : [CHAPTERS[chapterIndex]].filter(Boolean);

  return (
    <section id="features" className="scroll-mt-16 bg-[#ebe3d2] px-3 sm:px-5 lg:px-8">
      {visibleChapters.map((chapter) => {
        const SceneComponent = chapter.Scene;
        return (
          <div
            key={chapter.id}
            id={chapter.id}
            className="scroll-mt-16 py-4 sm:py-6"
          >
            <div className="book-spread relative mx-auto max-w-[1380px] overflow-hidden rounded-[16px] border border-[#2b241d]/18 px-5 py-10 sm:px-9 sm:py-14 lg:px-14 lg:py-16">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
                {/* Text Column */}
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.68, ease: EASE_PRINT }}
                  className={`lg:col-span-5 ${chapter.reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="font-typed text-[12px] font-bold tracking-[0.1em] text-[#524c40]">
                      {chapter.index}
                    </span>
                    <span className="h-px w-8 bg-[#2b241d]/30" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#68625c]">
                      {chapter.eyebrow}
                    </span>
                  </div>

                  <h3 className="font-display text-[2.35rem] font-bold leading-[0.98] tracking-[-0.045em] text-[#1c1a1f]/90 sm:text-[3rem] lg:text-[3.35rem]">
                    {chapter.title}
                  </h3>

                  <div className="paper-well mt-6 rounded-[10px] p-5">
                    <p className="text-[15px] leading-[1.6] text-[#1c1a1f]/88">
                      {chapter.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-[#2b241d]/16 pt-5">
                    {chapter.details.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#1c1a1f]"
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${chapter.accent}`} />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={onLaunchStudio}
                    className="mt-7 text-[13.5px] font-medium text-[#1c1a1f] underline decoration-[0.08em] underline-offset-[0.3em] transition-opacity hover:opacity-65"
                  >
                    Open in Studio
                  </button>
                </motion.div>

                {/* 3D Installation Column */}
                <motion.div
                  initial={{ opacity: 0, x: chapter.reverse ? -22 : 22 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.08, ease: EASE_PRINT }}
                  className={`lg:col-span-7 ${chapter.reverse ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div
                    className={`paper-well relative h-[320px] w-full overflow-hidden rounded-[16px] ${chapter.wash} sm:h-[400px] lg:h-[460px]`}
                  >
                    <LazyCanvas
                      camera={chapter.camera}
                      className="h-full w-full"
                      fallback={
                        <SceneFallback
                          label={chapter.eyebrow}
                          variant={chapter.fallbackVariant}
                        />
                      }
                    >
                      <SceneComponent />
                    </LazyCanvas>
                    <span className="paper-pill pointer-events-none absolute bottom-4 left-4 rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#1c1a1f]/80">
                      Plate {chapter.index} · Interactive 3D
                    </span>
                  </div>
                </motion.div>
              </div>
              <div className="mt-10 flex items-center justify-between border-t border-[#2b241d]/14 pt-4 text-[11px] font-medium tracking-[0.08em] text-[#68625c]">
                <span>{chapter.index}</span>
                <span className="font-typed hidden uppercase tracking-[0.12em] sm:inline">STUDIOFLOW / {chapter.eyebrow}</span>
                <span>{String(Number(chapter.index) + 1).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
