import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Runs GSAP animations scoped to `scopeRef`, strictly gated by
 * `(prefers-reduced-motion: no-preference)` and cleaned up on unmount.
 */
export function useGsapScope(
  scopeRef: RefObject<HTMLElement | null>,
  setup: (ctx: gsap.Context) => void,
  deps: unknown[] = [],
) {
  useEffect(() => {
    const el = scopeRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context((self) => {
        setup(self);
      }, el);
      return () => ctx.revert();
    });

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
