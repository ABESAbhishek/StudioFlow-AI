import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, Trash2, ArrowUpRight, Download } from 'lucide-react';
import { formatTimestamp, exportKitAsTxt } from '../lib/formatters';

export default function SavedIdeas({
  savedIdeas,
  activeId,
  onOpenIdea,
  onDeleteIdea,
  onNotify,
}) {
  const handleQuickExport = (idea) => {
    const filename = exportKitAsTxt(idea.kit, idea.meta);
    onNotify(`Exported ${filename}`, 'success');
  };

  return (
    <section
      id="saved-ideas"
      className="scroll-mt-16 bg-[#ebe3d2] px-3 py-8 sm:px-5 sm:py-12 lg:px-8"
    >
      <div className="book-spread relative mx-auto max-w-[1380px] overflow-hidden rounded-[16px] border border-[#2b241d]/18 px-5 py-10 sm:px-9 sm:py-14 lg:px-14 lg:py-16">
        <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#766c5c]">
              Archive Library
            </p>
            <h2 className="mt-2 font-display text-[2.1rem] font-bold tracking-[-0.04em] text-[#1c1a1f]/90 sm:text-[2.6rem]">
              Saved release <em className="italic">kits</em>
            </h2>
          </div>

          <div className="paper-pill inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-[12px] font-medium text-[#524c40]">
            <Bookmark className="h-3.5 w-3.5 text-[#c96f4e]" />
            <span>
              {savedIdeas.length} saved {savedIdeas.length === 1 ? 'kit' : 'kits'} · stored locally
            </span>
          </div>
        </div>

        {savedIdeas.length === 0 ? (
          <div className="paper-well rounded-[12px] px-6 py-14 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#2b241d]/18 bg-[#fffdf8] text-[#766c5c]">
              <Bookmark className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-[1.25rem] font-bold text-[#1c1a1f]">
              No saved kits yet
            </h3>
            <p className="mx-auto mt-1.5 max-w-sm text-[14px] leading-[1.6] text-[#68625c]">
              Generate a release kit above and press{' '}
              <strong className="font-bold text-[#1c1a1f]">Save idea</strong> to keep it in
              your archive library.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence initial={false}>
              {savedIdeas.map((idea) => {
                const isActive = activeId === idea.id;
                return (
                  <motion.article
                    key={idea.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex flex-col justify-between border bg-[#fffdf8] p-5 transition-all duration-150 ${
                      isActive ? 'border-[#1c1a1f] shadow-[0_12px_28px_-16px_rgba(43,36,29,0.28)]' : 'border-[#2b241d]/22 hover:border-[#1c1a1f]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="bg-[#1c1a1f] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#fffdf8]">
                          {idea.meta?.format}
                        </span>
                        <span className="border border-[#2b241d]/20 bg-[#f7f0e0] px-2 py-0.5 text-[10.5px] font-medium text-[#524c40]">
                          {idea.meta?.genre}
                        </span>
                        <span className="border border-[#2b241d]/20 bg-[#f7f0e0] px-2 py-0.5 text-[10.5px] font-medium text-[#524c40]">
                          {idea.meta?.mood}
                        </span>
                      </div>

                      <h3 className="mt-3 line-clamp-2 font-display text-[1.1rem] font-bold leading-[1.3] text-[#1c1a1f]">
                        {idea.kit?.titles?.[0] || 'Untitled Release Kit'}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-[13px] leading-[1.55] text-[#68625c]">
                        {idea.meta?.concept}
                      </p>

                      <p className="font-typed mt-3 text-[10.5px] text-[#766c5c]">
                        {idea.meta?.platform} · {formatTimestamp(idea.savedAt || idea.createdAt)}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#2b241d]/16 pt-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenIdea(idea)}
                        className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#1c1a1f] underline decoration-[0.08em] underline-offset-[0.25em] hover:opacity-65"
                      >
                        Reopen
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleQuickExport(idea)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#68625c] transition-colors hover:bg-[#f7f0e0] hover:text-[#1c1a1f]"
                          title="Export TXT"
                          aria-label="Export saved kit as TXT"
                        >
                          <Download className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteIdea(idea.id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#68625c] transition-colors hover:bg-[#f3e2de] hover:text-[#a33b2e]"
                          title="Delete kit"
                          aria-label="Delete saved kit"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}
        <div className="mt-10 flex items-center justify-between border-t border-[#2b241d]/14 pt-4 text-[11px] font-medium tracking-[0.08em] text-[#68625c]">
          <span>09</span>
          <span className="font-typed hidden uppercase tracking-[0.12em] sm:inline">Archive</span>
          <span>10</span>
        </div>
      </div>
    </section>
  );
}
