import { motion } from 'framer-motion';
import { Clock, ArrowUpRight } from 'lucide-react';
import ConceptForm from './ConceptForm';
import ResultsPanel from './ResultsPanel';
import { formatTimestamp } from '../lib/formatters';

export default function CreativeWorkspace({
  form,
  onChangeField,
  onApplyExample,
  onSubmit,
  validationErrors,
  activeResult,
  isLoading,
  error,
  isSaved,
  onRegenerate,
  onSave,
  onExportTxt,
  onCopyAll,
  recentIdeas,
  onOpenIdea,
  onNotify,
}) {
  return (
    <section
      id="workspace"
      className="scroll-mt-16 bg-[#ebe3d2] px-3 py-8 sm:px-5 sm:py-12 lg:px-8"
    >
      <div className="book-spread relative mx-auto max-w-[1380px] overflow-hidden rounded-[16px] border border-[#2b241d]/18 px-5 py-10 sm:px-9 sm:py-14 lg:px-14 lg:py-16">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#766c5c]">
              Live Gemini Studio — Folio 08
            </p>
            <h2 className="mt-2 font-display text-[2.3rem] font-bold tracking-[-0.045em] text-[#1c1a1f]/90 sm:text-[2.95rem]">
              Let&rsquo;s craft something <em className="italic">real</em>
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-[1.6] text-[#68625c]">
            Type your concept directly on the studio notepad—then refine every title,
            description, hashtag, and thumbnail cue on the right.
          </p>
        </motion.div>

        {/* Two-Column Archival Workspace */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-7">
          <div className="lg:col-span-5">
            <ConceptForm
              form={form}
              onChangeField={onChangeField}
              onApplyExample={onApplyExample}
              onSubmit={onSubmit}
              isLoading={isLoading}
              validationErrors={validationErrors}
            />
          </div>

          <div className="lg:col-span-7">
            <ResultsPanel
              activeResult={activeResult}
              isLoading={isLoading}
              error={error}
              isSaved={isSaved}
              onRegenerate={onRegenerate}
              onSave={onSave}
              onExportTxt={onExportTxt}
              onCopyAll={onCopyAll}
              onNotify={onNotify}
            />
          </div>
        </div>

        {/* Recently Generated Strip */}
        {recentIdeas.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 border-t border-[#2b241d]/18 pt-8"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#524c40]">
                <Clock className="h-3.5 w-3.5 text-[#c96f4e]" />
                Recently Generated
              </div>
              <span className="font-typed text-[11.5px] text-[#68625c]">
                {recentIdeas.length} {recentIdeas.length === 1 ? 'session' : 'sessions'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {recentIdeas.map((item) => {
                const isActive = activeResult?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenIdea(item)}
                    className={`group flex flex-col justify-between border p-4 text-left transition-all duration-150 ${
                      isActive
                        ? 'border-[#1c1a1f] bg-[#f3e6d4]'
                        : 'border-[#2b241d]/20 bg-[#fffdf8] hover:border-[#1c1a1f]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-typed text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#c96f4e]">
                          {item.meta?.format} · {item.meta?.platform}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#68625c] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1c1a1f]" />
                      </div>
                      <p className="mt-1.5 line-clamp-1 font-display text-[15px] font-bold text-[#1c1a1f]">
                        {item.kit?.titles?.[0] || item.meta?.concept}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.45] text-[#68625c]">
                        {item.meta?.concept}
                      </p>
                    </div>
                    <p className="font-typed mt-3 text-[10.5px] text-[#766c5c]">
                      {formatTimestamp(item.createdAt)}
                    </p>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
        <div className="mt-10 flex items-center justify-between border-t border-[#2b241d]/14 pt-4 text-[11px] font-medium tracking-[0.08em] text-[#68625c]">
          <span>08</span>
          <span className="font-typed hidden uppercase tracking-[0.12em] sm:inline">Live release studio</span>
          <span>09</span>
        </div>
      </div>
    </section>
  );
}
