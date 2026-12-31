import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  RotateCcw,
  Bookmark,
  BookmarkCheck,
  Download,
  Copy,
  Check,
  AlertCircle,
  Compass,
  Sparkles,
  FileText,
  Hash,
  Image as ImageIcon,
  Type,
} from 'lucide-react';
import ResultTabs from './ResultTabs';

const LOADING_STAGES = [
  'Reading your creative brief and tone...',
  'Drafting five distinct title angles...',
  'Composing publish-ready release description...',
  'Curating twelve discovery hashtags and thumbnail hooks...',
  'Setting final creative direction...',
];

function EmptyState() {
  const deliverables = [
    { icon: Type, title: '05 Title Angles', desc: 'Editorial, poetic, and search-ready.' },
    { icon: FileText, title: 'Full Description', desc: 'Hook, story context, and grounded CTA.' },
    { icon: Hash, title: '12 Hashtags', desc: 'Balanced niche and discovery tags.' },
    { icon: ImageIcon, title: '03 Thumbnail Hooks', desc: 'Short copy framed in 16:9 plates.' },
  ];

  return (
    <div className="paper-well flex h-full min-h-[480px] flex-col justify-between rounded-[12px] p-6 sm:p-8">
      <div>
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#2b241d]/20 bg-[#fffdf8] text-[#c96f4e]">
          <Sparkles className="h-5 w-5" />
        </div>
        <p className="font-typed text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#68625c]">
          02 · Release Dossier Output
        </p>
        <h3 className="mt-2 font-display text-[1.8rem] font-bold tracking-[-0.035em] text-[#1c1a1f]">
          Your studio dossier <em className="italic">appears here</em>
        </h3>
        <p className="mt-2.5 max-w-md text-[14.5px] leading-[1.6] text-[#68625c]">
          Describe your project on the notepad—or load one of the sample briefs—and
          generate a cohesive release kit ready to print and publish.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#2b241d]/18 pt-6 sm:grid-cols-2">
        {deliverables.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="border border-[#2b241d]/16 bg-[#fffdf8]/85 p-3.5"
            >
              <div className="flex items-center gap-2 text-[#1c1a1f]">
                <Icon className="h-4 w-4 text-[#c96f4e]" />
                <span className="font-display text-[14px] font-bold">{item.title}</span>
              </div>
              <p className="mt-1 text-[12px] text-[#68625c]">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LoadingState() {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStageIndex((prev) => (prev + 1) % LOADING_STAGES.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="flex min-h-[480px] flex-col border border-[#1c1a1f] bg-[#fffdf8] p-6 sm:p-8"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 border-b border-[#2b241d]/18 pb-5">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#f3e6d4]">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#e5b79f]/50" />
          <Sparkles className="relative h-4 w-4 text-[#c96f4e]" />
        </div>
        <div>
          <p className="font-display text-[16px] font-bold text-[#1c1a1f]">
            Preparing your release kit
          </p>
          <p className="font-typed mt-0.5 text-[12px] text-[#68625c]">
            {LOADING_STAGES[stageIndex]}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {[1, 2, 3, 4].map((row) => (
          <div
            key={row}
            className="border border-[#2b241d]/14 bg-[#f7f0e0]/60 p-4"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-1 items-center gap-3">
                <div className="shimmer-line h-6 w-6 rounded-full" />
                <div className="flex-1 space-y-2">
                  <div className="shimmer-line h-3.5 w-[72%]" />
                  <div className="shimmer-line h-2.5 w-[28%]" />
                </div>
              </div>
              <div className="shimmer-line h-7 w-14" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 border border-[#2b241d]/14 bg-[#f3e6d4]/60 p-4">
        <div className="shimmer-line mb-2 h-2.5 w-28" />
        <div className="shimmer-line mb-1.5 h-3 w-full" />
        <div className="shimmer-line h-3 w-[82%]" />
      </div>
    </div>
  );
}

function ErrorState({ error, onRetry }) {
  const isMissingKey = error?.code === 'MISSING_API_KEY';

  return (
    <div
      className="flex min-h-[440px] flex-col items-start justify-center border border-[#a33b2e] bg-[#fffdf8] p-6 sm:p-8"
      role="alert"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f3e2de] text-[#a33b2e]">
        <AlertCircle className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-display text-[1.45rem] font-bold tracking-[-0.025em] text-[#1c1a1f]">
        {isMissingKey ? 'AI provider key required' : 'Generation could not be completed'}
      </h3>
      <p className="mt-2 max-w-lg text-[14.5px] leading-[1.6] text-[#68625c]">
        {error?.message || 'An unexpected error occurred while contacting an AI provider.'}
      </p>

      {isMissingKey && (
        <div className="paper-well mt-4 w-full max-w-lg rounded-[8px] p-4 text-[12.5px] text-[#1c1a1f]">
          <p className="font-bold uppercase tracking-[0.08em]">Quick setup:</p>
          <ol className="font-typed mt-2 list-inside list-decimal space-y-1 text-[#524c40]">
            <li>
              Copy <code className="bg-[#f7f0e0] px-1.5 py-0.5">.env.example</code> to{' '}
              <code className="bg-[#f7f0e0] px-1.5 py-0.5">.env</code>
            </li>
            <li>
              Add <code className="bg-[#f7f0e0] px-1.5 py-0.5">GEMINI_API_KEY</code> or the free{' '}
              <code className="bg-[#f7f0e0] px-1.5 py-0.5">OPENROUTER_API_KEY</code>
            </li>
            <li>Restart the server and press Retry</li>
          </ol>
        </div>
      )}

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex items-center gap-2 bg-[#1c1a1f] px-5 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#fffdf8] transition-colors hover:bg-[#3a3531]"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Try again
      </button>
    </div>
  );
}

export default function ResultsPanel({
  activeResult,
  isLoading,
  error,
  isSaved,
  onRegenerate,
  onSave,
  onExportTxt,
  onCopyAll,
  onNotify,
}) {
  const [copiedAll, setCopiedAll] = useState(false);

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState error={error} onRetry={onRegenerate} />;
  if (!activeResult) return <EmptyState />;

  const { kit, meta } = activeResult;

  const handleCopyAllClick = async () => {
    const ok = await onCopyAll();
    if (ok) {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 1800);
    }
  };

  return (
    <motion.div
      key={activeResult.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="border border-[#1c1a1f] bg-[#fffdf8] p-5 sm:p-6"
    >
      {/* Header & Badges */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#1c1a1f] pb-4">
        <div>
          <p className="font-typed text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#c96f4e]">
            02 · Generated Release Dossier
          </p>
          {meta?.model === 'local/offline-template' && (
            <p className="mt-2 inline-flex border border-[#9a6b24]/35 bg-[#f5ead5] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#76521e]">
              Offline template fallback · review before publishing
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {meta?.format && (
              <span className="bg-[#1c1a1f] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#fffdf8]">
                {meta.format}
              </span>
            )}
            {meta?.genre && (
              <span className="border border-[#2b241d]/25 bg-[#f7f0e0] px-2.5 py-0.5 text-[11px] font-medium text-[#1c1a1f]">
                {meta.genre}
              </span>
            )}
            {meta?.mood && (
              <span className="border border-[#2b241d]/25 bg-[#f7f0e0] px-2.5 py-0.5 text-[11px] font-medium text-[#1c1a1f]">
                {meta.mood}
              </span>
            )}
            {meta?.platform && (
              <span className="border border-[#c96f4e]/50 bg-[#f3e6d4] px-2.5 py-0.5 text-[11px] font-bold text-[#1c1a1f]">
                {meta.platform}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRegenerate}
            className="paper-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium text-[#1c1a1f]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Regenerate
          </button>

          <button
            type="button"
            onClick={onSave}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
              isSaved
                ? 'bg-[#c96f4e] text-[#fffdf8]'
                : 'paper-pill text-[#1c1a1f]'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="h-3.5 w-3.5" />
                Saved
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5" />
                Save idea
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyAllClick}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
              copiedAll
                ? 'bg-[#7f8f5a] text-[#fffdf8]'
                : 'paper-pill text-[#1c1a1f]'
            }`}
          >
            {copiedAll ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedAll ? 'Copied all' : 'Copy all'}
          </button>

          <button
            type="button"
            onClick={onExportTxt}
            className="inline-flex items-center gap-1.5 bg-[#1c1a1f] px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#fffdf8] transition-colors hover:bg-[#3a3531]"
          >
            <Download className="h-3.5 w-3.5" />
            Export TXT
          </button>
        </div>
      </div>

      {/* Creative Direction */}
      {kit.creative_note && (
        <div className="paper-well my-5 rounded-[8px] p-4">
          <div className="mb-1.5 flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#c96f4e]">
            <Compass className="h-3.5 w-3.5" />
            Creative Direction
          </div>
          <p className="text-[13.5px] leading-[1.65] text-[#1c1a1f]">{kit.creative_note}</p>
        </div>
      )}

      <ResultTabs kit={kit} onNotify={onNotify} />
    </motion.div>
  );
}
