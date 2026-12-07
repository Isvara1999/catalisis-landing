import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import { mockMatchMedia } from './matchMedia';

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.classList.remove('theme-dark');
  mockMatchMedia(false);
});

// jsdom no implementa IntersectionObserver, que usa motion (whileInView).
class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal('IntersectionObserver', IntersectionObserverMock);

mockMatchMedia(false);
