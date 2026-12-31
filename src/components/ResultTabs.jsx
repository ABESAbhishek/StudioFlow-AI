import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Type, FileText, Hash, Image as ImageIcon } from 'lucide-react';
import { copyToClipboard } from '../lib/formatters';

const TABS = [
  { id: 'titles', label: 'Titles', icon: Type },
  { id: 'description', label: 'Description', icon: FileText },
  { id: 'hashtags', label: 'Hashtags', icon: Hash },
  { id: 'thumbnail', label: 'Thumbnail', icon: ImageIcon },
];

const THUMBNAIL_STYLES = [
  {
    name: 'Ink Darkroom',
    note: 'High-contrast moody plate · Printed cream typography',
    frameClass: 'bg-[#1c1a1f] text-[#fffdf8] border-[#1c1a1f]',
    accentClass: 'bg-[#c96f4e] text-[#fffdf8]',
    overlayClass: 'bg-[radial-gradient(circle_at_80%_20%,rgba(201,111,78,0.45),transparent_58%)]',
    pillText: 'PLATE 01',
  },
  {
    name: 'Warm Sand',
    note: 'Soft parchment negative space · Crisp ink lockup',
    frameClass: 'bg-[#f3e6d4] text-[#1c1a1f] border-[#2b241d]/25',
    accentClass: 'bg-[#1c1a1f] text-[#fffdf8]',
    overlayClass: 'bg-[linear-gradient(135deg,rgba(255,253,248,0.55)_0%,transparent_60%)]',
    pillText: 'PLATE 02',
  },
  {
    name: 'Terracotta Print',
    note: 'Bold archival poster · Center-weighted composition',
    frameClass: 'bg-[#c96f4e] text-[#fffdf8] border-[#a5563b]',
    accentClass: 'bg-[#fffdf8] text-[#1c1a1f]',
    overlayClass: 'bg-[radial-gradient(circle_at_18%_85%,rgba(255,214,140,0.4),transparent_55%)]',
    pillText: 'PLATE 03',
  },
];

function CopyButton({ onCopy, isCopied, label = 'Copy', size = 'sm' }) {
  return (
    <button
      type="button"
      onClick={onCopy}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full font-medium transition-all duration-150 ${
        size === 'sm' ? 'px-2.5 py-1 text-[11.5px]' : 'px-3 py-1.5 text-[12px]'
      } ${
        isCopied
          ? 'bg-[#7f8f5a] text-[#fffdf8]'
          : 'paper-pill text-[#1c1a1f]'
      }`}
      aria-label={label}
    >
      {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3 w-3" />}
      <span>{isCopied ? 'Copied' : label}</span>
    </button>
  );
}

export default function ResultTabs({ kit, onNotify }) {
  const [activeTab, setActiveTab] = useState('titles');
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (text, key, toastMessage) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      onNotify(toastMessage || 'Copied to clipboard', 'success');
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } else {
      onNotify('Unable to copy automatically. Please select and copy manually.', 'error');
    }
  };

  return (
    <div>
      <div
        className="no-scrollbar -mx-1 flex overflow-x-auto border-b border-[#2b241d]/20 px-1"
        role="tablist"
        aria-label="Generated release kit sections"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex shrink-0 items-center gap-1.5 px-3.5 py-3 text-[11.5px] font-bold uppercase tracking-[0.1em] transition-colors sm:px-4 ${
                isActive ? 'text-[#1c1a1f]' : 'text-[#766c5c] hover:text-[#1c1a1f]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
              {isActive && (
                <motion.span
                  layoutId="activeResultTabUnderline"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#c96f4e]"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="pt-5">
        <AnimatePresence mode="wait">
          {activeTab === 'titles' && (
            <motion.div
              key="titles"
              role="tabpanel"
              id="panel-titles"
              aria-labelledby="tab-titles"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="divide-y divide-[#2b241d]/16 border-y border-[#2b241d]/16"
            >
              {kit.titles.map((title, index) => (
                <div
                  key={`${index}-${title.slice(0, 12)}`}
                  className="flex flex-col justify-between gap-3 py-4 transition-colors hover:bg-[#f7f0e0]/50 sm:flex-row sm:items-center sm:px-2"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="font-typed mt-0.5 text-[11.5px] font-bold text-[#c96f4e]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="font-display text-[15.5px] font-bold leading-[1.35] text-[#1c1a1f]">
                        {title}
                      </p>
                      <p className="font-typed mt-1 text-[11px] text-[#766c5c]">
                        {title.length} chars{title.length <= 65 ? ' · ideal length' : ''}
                      </p>
                    </div>
                  </div>
                  <div className="self-end sm:self-center">
                    <CopyButton
                      isCopied={copiedKey === `title-${index}`}
                      onCopy={() => handleCopy(title, `title-${index}`, `Title ${index + 1} copied`)}
                      label="Copy"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'description' && (
            <motion.div
              key="description"
              role="tabpanel"
              id="panel-description"
              aria-labelledby="tab-description"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <div className="paper-well rounded-[8px] p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#2b241d]/18 pb-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#524c40]">
                      Publish-Ready Description
                    </p>
                    <p className="font-typed mt-0.5 text-[11px] text-[#766c5c]">
                      {kit.description.split(/\s+/).filter(Boolean).length} words · {kit.description.length} chars
                    </p>
                  </div>
                  <CopyButton
                    isCopied={copiedKey === 'description'}
                    onCopy={() => handleCopy(kit.description, 'description', 'Description copied')}
                    label="Copy description"
                    size="md"
                  />
                </div>
                <div className="whitespace-pre-line text-[14.5px] leading-[1.72] text-[#1c1a1f]">
                  {kit.description}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'hashtags' && (
            <motion.div
              key="hashtags"
              role="tabpanel"
              id="panel-hashtags"
              aria-labelledby="tab-hashtags"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[13px] text-[#68625c]">
                  {kit.hashtags.length} discovery tags — click any pill to copy.
                </p>
                <CopyButton
                  isCopied={copiedKey === 'all-hashtags'}
                  onCopy={() =>
                    handleCopy(kit.hashtags.join(' '), 'all-hashtags', 'All hashtags copied')
                  }
                  label="Copy all"
                  size="md"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {kit.hashtags.map((tag, index) => {
                  const key = `tag-${index}`;
                  const isCopied = copiedKey === key;
                  return (
                    <button
                      key={`${tag}-${index}`}
                      type="button"
                      onClick={() => handleCopy(tag, key, `Copied ${tag}`)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-150 ${
                        isCopied
                          ? 'bg-[#c96f4e] text-[#fffdf8]'
                          : 'paper-pill text-[#1c1a1f]'
                      }`}
                    >
                      <span>{tag}</span>
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3 w-3 opacity-45" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'thumbnail' && (
            <motion.div
              key="thumbnail"
              role="tabpanel"
              id="panel-thumbnail"
              aria-labelledby="tab-thumbnail"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3"
            >
              {kit.thumbnail.map((text, index) => {
                const style = THUMBNAIL_STYLES[index % THUMBNAIL_STYLES.length];
                const key = `thumb-${index}`;
                return (
                  <div
                    key={`${text}-${index}`}
                    className="flex flex-col overflow-hidden border border-[#2b241d]/22 bg-[#fffdf8]"
                  >
                    <div
                      className={`relative flex aspect-[16/10] flex-col justify-between overflow-hidden border-b p-4 ${style.frameClass}`}
                    >
                      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${style.overlayClass}`} />
                      <div className="relative flex items-center justify-between">
                        <span
                          className={`px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] ${style.accentClass}`}
                        >
                          {style.pillText}
                        </span>
                        <span className="font-typed text-[10px] opacity-75">16:9</span>
                      </div>
                      <p className="relative font-display text-[1.2rem] font-bold italic leading-[1.06] tracking-[-0.03em]">
                        {text}
                      </p>
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
                      <div>
                        <p className="font-display text-[13px] font-bold text-[#1c1a1f]">
                          {style.name}
                        </p>
                        <p className="mt-0.5 text-[11.5px] leading-[1.4] text-[#68625c]">
                          {style.note}
                        </p>
                      </div>
                      <CopyButton
                        isCopied={copiedKey === key}
                        onCopy={() => handleCopy(text, key, `Thumbnail text ${index + 1} copied`)}
                        label="Copy text"
                      />
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
