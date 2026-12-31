import { Sparkles, Loader2, ArrowUpRight } from 'lucide-react';
import {
  CONTENT_FORMATS,
  GENRES,
  MOODS,
  PLATFORMS,
  EXAMPLE_CONCEPTS,
  MAX_CONCEPT_LENGTH,
  MIN_CONCEPT_LENGTH,
} from '../lib/constants';

function OptionGroup({ label, options, value, onChange, name, error }) {
  return (
    <div className="border-t border-[#2b241d]/18 pt-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#524c40]">
          {label}
        </span>
        {error && <span className="text-[11px] font-bold text-[#a33b2e]">{error}</span>}
      </div>
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={label}>
        {options.map((option) => {
          const active = value === option;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              name={name}
              aria-checked={active}
              onClick={() => onChange(option)}
              className={`rounded-full px-3 py-1 text-[12px] font-medium transition-all duration-150 ${
                active
                  ? 'bg-[#1c1a1f] text-[#fffdf8]'
                  : 'paper-pill text-[#1c1a1f]'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Tactile Urbanworks-inspired lined-paper creative brief notepad.
 */
export default function ConceptForm({
  form,
  onChangeField,
  onApplyExample,
  onSubmit,
  isLoading,
  validationErrors,
}) {
  const charCount = form.concept.length;
  const isTooShort = charCount > 0 && charCount < MIN_CONCEPT_LENGTH;

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !isLoading) {
      e.preventDefault();
      onSubmit(e);
    }
  };

  return (
    <div className="border border-[#1c1a1f] bg-[#fffdf8]">
      {/* Notepad Header */}
      <div className="flex items-start justify-between gap-4 border-b border-[#1c1a1f] bg-[#f3e6d4]/65 px-5 py-4">
        <div>
          <p className="font-typed text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#524c40]">
            01 · Release Brief Notepad
          </p>
          <h3 className="mt-0.5 font-display text-[1.35rem] font-bold tracking-[-0.03em] text-[#1c1a1f]">
            Describe your release
          </h3>
        </div>
        <span className="font-typed hidden border border-[#2b241d]/28 bg-[#f7f0e0] px-2 py-0.5 text-[10px] font-bold text-[#524c40] sm:inline-block">
          Ctrl+↵
        </span>
      </div>

      {/* Clickable Example Briefs */}
      <div className="border-b border-[#1c1a1f] bg-[#faf4e8] px-5 py-4">
        <p className="mb-2 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#68625c]">
          Sample briefs
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {EXAMPLE_CONCEPTS.map((example) => {
            const isSelected = form.concept.trim() === example.concept.trim();
            return (
              <button
                key={example.id}
                type="button"
                onClick={() => onApplyExample(example)}
                className={`group flex flex-col items-start border p-2.5 text-left transition-all duration-150 ${
                  isSelected
                    ? 'border-[#1c1a1f] bg-[#f3e6d4]'
                    : 'border-[#2b241d]/22 bg-[#fffdf8] hover:border-[#1c1a1f]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <span className="font-display text-[12.5px] font-bold text-[#1c1a1f]">
                    {example.label}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#68625c] group-hover:text-[#1c1a1f]" />
                </div>
                <span className="mt-0.5 line-clamp-2 text-[11px] leading-[1.35] text-[#68625c]">
                  {example.summary}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 p-5 sm:p-6" noValidate>
        {/* Lined-paper Courier Concept Textarea */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="creative-concept"
              className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#524c40]"
            >
              Creative Concept
            </label>
            <span
              className={`font-typed text-[11px] tabular-nums ${
                charCount > MAX_CONCEPT_LENGTH
                  ? 'font-bold text-[#a33b2e]'
                  : isTooShort
                    ? 'text-[#a36b2a]'
                    : 'text-[#766c5c]'
              }`}
            >
              {charCount}/{MAX_CONCEPT_LENGTH}
            </span>
          </div>
          <textarea
            id="creative-concept"
            rows={5}
            value={form.concept}
            maxLength={MAX_CONCEPT_LENGTH + 50}
            onChange={(e) => onChangeField('concept', e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your song, short film, music video, or podcast—the story, texture, and mood..."
            className="lined-paper font-typed w-full resize-y border-none bg-transparent px-1 py-0 text-[13.5px] font-bold text-[#1c1a1f] placeholder:font-normal placeholder:text-[#9c9381] focus:outline-none"
            aria-invalid={Boolean(validationErrors.concept)}
            aria-describedby={validationErrors.concept ? 'concept-error' : undefined}
          />
          {validationErrors.concept && (
            <p id="concept-error" className="mt-1.5 text-[12px] font-bold text-[#a33b2e]">
              {validationErrors.concept}
            </p>
          )}
        </div>

        <OptionGroup
          label="Content Format"
          name="format"
          options={CONTENT_FORMATS}
          value={form.format}
          onChange={(v) => onChangeField('format', v)}
          error={validationErrors.format}
        />

        <OptionGroup
          label="Genre"
          name="genre"
          options={GENRES}
          value={form.genre}
          onChange={(v) => onChangeField('genre', v)}
          error={validationErrors.genre}
        />

        <OptionGroup
          label="Mood"
          name="mood"
          options={MOODS}
          value={form.mood}
          onChange={(v) => onChangeField('mood', v)}
          error={validationErrors.mood}
        />

        <OptionGroup
          label="Platform"
          name="platform"
          options={PLATFORMS}
          value={form.platform}
          onChange={(v) => onChangeField('platform', v)}
          error={validationErrors.platform}
        />

        <div className="border-t border-[#1c1a1f] pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex w-full items-center justify-center gap-2 bg-[#1c1a1f] px-5 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#fffdf8] transition-colors hover:bg-[#3a3531] disabled:cursor-not-allowed disabled:opacity-75"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Drafting release kit...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate Release Kit
              </>
            )}
          </button>
          <p className="mt-2.5 text-center text-[11px] text-[#766c5c]">
            Sent securely to your server&rsquo;s AI provider. Keys stay strictly server-side.
          </p>
        </div>
      </form>
    </div>
  );
}
