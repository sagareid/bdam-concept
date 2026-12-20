import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

afterEach(() => cleanup());

/** Tests set this to simulate `prefers-reduced-motion: reduce`. */
export const media = { reducedMotion: false, maxWidth768: false };

window.matchMedia = ((query: string) => ({
  matches:
    (query.includes('prefers-reduced-motion') && query.includes('reduce') && media.reducedMotion) ||
    (query.includes('max-width') && media.maxWidth768),
  media: query,
  onchange: null,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
  dispatchEvent: () => false,
})) as typeof window.matchMedia;

class IO {
  constructor(private cb: IntersectionObserverCallback) {}
  observe(el: Element) {
    queueMicrotask(() =>
      this.cb([{ isIntersecting: true, target: el, intersectionRatio: 1, boundingClientRect: el.getBoundingClientRect() } as IntersectionObserverEntry], this as unknown as IntersectionObserver),
    );
  }
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}
window.IntersectionObserver = IO as unknown as typeof IntersectionObserver;
window.scrollTo = () => {};
