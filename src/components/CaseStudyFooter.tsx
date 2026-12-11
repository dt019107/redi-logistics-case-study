import { imgGroup5, imgGroup6 } from '../assetsMap';

export default function CaseStudyFooter() {
  return (
    <footer className="border-t border-[#1f2430]/10 bg-[#fffdf5]/60">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="relative inline-block h-6 w-[68px] shrink-0">
              <span className="absolute inset-[0_0.22%_0_32.36%]">
                <img
                  alt="Redi Logistics"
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
            <span className="text-sm text-[#4a505c]">Courier &amp; Logistics Mobile App</span>
          </div>
          <p className="text-sm text-[#717784]">
            Designed by Deepak Tiwari &middot; July &ndash; August 2026
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#top"
            className="text-sm font-medium text-[#4a505c] hover:text-[#1f2430] transition-colors"
          >
            Back to top
          </a>
          <a
            href="https://dt019107.github.io/deepak-portfolio-website/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0a46a8] text-white text-sm font-medium hover:bg-[#083786] transition-colors"
          >
            View Portfolio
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
        </div>
      </div>
    </footer>
  );
}
