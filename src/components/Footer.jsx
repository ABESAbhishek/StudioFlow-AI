export default function Footer({ onNavigateSection, onLaunchStudio }) {
  const handleNav = (e, id) => {
    e.preventDefault();
    onNavigateSection?.(id);
  };

  return (
    <footer className="border-t border-[#2b241d]/18 bg-[#f7f0e0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-[1.25rem] font-bold italic tracking-[-0.04em] text-[#1c1a1f]">
                studioflow
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#68625c]">
                ai
              </span>
            </div>
            <p className="mt-3 max-w-sm text-[14px] leading-[1.6] text-[#68625c]">
              An intelligent creative studio for independent musicians, filmmakers,
              producers, and creative teams preparing their next release.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#766c5c]">
              Product
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#1c1a1f]">
              <li>
                <a
                  href="#features"
                  onClick={(e) => handleNav(e, 'features')}
                  className="underline-offset-[0.25em] hover:underline"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#product"
                  onClick={(e) => handleNav(e, 'product')}
                  className="underline-offset-[0.25em] hover:underline"
                >
                  Preview
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => handleNav(e, 'how-it-works')}
                  className="underline-offset-[0.25em] hover:underline"
                >
                  How It Works
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onLaunchStudio}
                  className="underline-offset-[0.25em] hover:underline"
                >
                  Launch Studio
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#766c5c]">
              Studio
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#1c1a1f]">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleNav(e, 'about')}
                  className="underline-offset-[0.25em] hover:underline"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@studioflow.ai"
                  className="underline-offset-[0.25em] hover:underline"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#766c5c]">
              Connect
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[14px] text-[#1c1a1f]">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[0.08em] underline-offset-[0.25em] hover:opacity-65"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[0.08em] underline-offset-[0.25em] hover:opacity-65"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[0.08em] underline-offset-[0.25em] hover:opacity-65"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#2b241d]/18 pt-6 text-[11.5px] tracking-[0.06em] text-[#1c1a1f]/70 sm:flex-row sm:items-center">
          <p>© 2027 STUDIOFLOW AI.</p>
          <p className="font-typed">09 · 10 — Powered by Google Gemini</p>
        </div>
      </div>
    </footer>
  );
}
