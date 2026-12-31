export default function SceneFallback({ label = 'Interactive Studio Installation', variant = 'vinyl' }) {
  return (
    <div
      className="flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-[#2b241d]/14 bg-[#efe7d6]"
      aria-label={label}
    >
      <div className="relative flex flex-col items-center">
        {variant === 'vinyl' ? (
          <div className="vinyl-disc animate-vinyl-spin relative h-44 w-44 rounded-full sm:h-56 sm:w-56">
            <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c96f4e] shadow-inner">
              <div className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f7f0e0]" />
            </div>
            <div className="vinyl-sheen absolute inset-0 rounded-full" />
          </div>
        ) : (
          <div className="relative flex h-44 w-56 items-center justify-center">
            <div className="h-28 w-40 -rotate-3 rounded-xl border border-[#2b241d]/20 bg-[#fffdf8] shadow-md" />
            <div className="absolute h-24 w-36 translate-x-6 translate-y-4 rotate-3 rounded-xl bg-[#c96f4e] shadow-md" />
          </div>
        )}
        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#68625c]">
          {label}
        </p>
      </div>
    </div>
  );
}
