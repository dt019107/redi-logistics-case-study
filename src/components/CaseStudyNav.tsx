import { useEffect, useState } from 'react';
import { imgGroup5, imgGroup6 } from '../assetsMap';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'research', label: 'Research' },
  { id: 'identity', label: 'Identity' },
  { id: 'wireframes', label: 'Wireframes' },
  { id: 'hifi', label: 'Hi-Fi UI' },
  { id: 'dark-mode', label: 'Dark Mode' },
  { id: 'summary', label: 'Summary' },
];

export default function CaseStudyNav() {
  const [activeId, setActiveId] = useState<string>('overview');
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total > 0) {
        setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateActive = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveId('summary');
        return;
      }

      const offset = 128;
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#fff7db] border-b border-[#1f2430]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 rounded-md focus-visible:outline-2"
          aria-label="Redi Logistics Case Study — Back to top"
        >
          <span className="relative inline-block h-7 w-[78px] shrink-0">
            <span className="absolute inset-[0_0.22%_0_32.36%]">
              <img
                alt=""
                className="block size-full object-contain"
                src={imgGroup5}
              />
            </span>
            <span className="absolute inset-[0.22%_70.84%_6.47%_0]">
              <img
                alt=""
                className="block size-full object-contain"
                src={imgGroup6}
              />
            </span>
          </span>
          <span className="hidden sm:inline-block font-mono-meta text-xs text-[#717784] border-l border-[#1f2430]/15 pl-3">
            UX Case Study
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Case study sections" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3 py-1.5 rounded-xl text-sm transition-colors ${
                  isActive
                    ? 'bg-[#0a46a8]/10 text-[#0a46a8] font-semibold after:absolute after:inset-x-3 after:-bottom-[12px] after:h-0.5 after:bg-[#0a46a8]'
                    : 'font-medium text-[#4a505c] hover:text-[#1f2430] hover:bg-[#1f2430]/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://dt019107.github.io/deepak-portfolio-website/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1f2430] text-white text-sm font-medium hover:bg-[#32394a] transition-colors"
          >
            Portfolio
            <svg
              aria-hidden="true"
              className="size-3.5"
              fill="none"
              viewBox="0 0 16 16"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" />
            </svg>
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center size-10 rounded-xl border border-[#1f2430]/15 text-[#1f2430] hover:bg-[#1f2430]/5 transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-case-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <svg
              aria-hidden="true"
              className="size-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-case-nav"
          aria-label="Case study sections"
          className="lg:hidden border-t border-[#1f2430]/10 bg-[#fffdf5] px-5 py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0a46a8]/10 text-[#0a46a8]'
                    : 'text-[#4a505c] hover:text-[#1f2430] hover:bg-[#1f2430]/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}

      {/* Reading progress rail */}
      <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-[#0a46a8] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
