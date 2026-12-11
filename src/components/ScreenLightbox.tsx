import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

interface ScreenLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
  alt: string;
  title?: string;
  onPrev?: () => void;
  onNext?: () => void;
}

export default function ScreenLightbox({
  isOpen,
  onClose,
  src,
  alt,
  title,
  onPrev,
  onNext,
}: ScreenLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced && backdropRef.current && panelRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.2, ease: 'power2.out' },
      );
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, scale: 0.96, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.26, ease: 'power3.out' },
      );
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={title || alt}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f2430]/85 backdrop-blur-sm p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="relative max-w-5xl w-full max-h-[90dvh] flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full flex items-center justify-between text-white">
          <p className="text-sm font-medium truncate pr-4">{title || alt}</p>
          <div className="flex items-center gap-2 shrink-0">
            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous screen"
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors"
              >
                Prev
              </button>
            )}
            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next screen"
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors"
              >
                Next
              </button>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex items-center justify-center size-9 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors"
            >
              <svg
                aria-hidden="true"
                className="size-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="w-full overflow-auto rounded-2xl bg-[#fffdf5] p-3 sm:p-5 flex items-center justify-center max-h-[80dvh]">
          <img src={src} alt={alt} className="max-w-full max-h-[74dvh] w-auto h-auto object-contain rounded-xl" />
        </div>
      </div>
    </div>
  );
}
