import "@testing-library/jest-dom/vitest";

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.ResizeObserver ??= ResizeObserverMock;

HTMLElement.prototype.scrollIntoView =
  HTMLElement.prototype.scrollIntoView ??
  function () {};

globalThis.requestAnimationFrame =
  globalThis.requestAnimationFrame ??
  ((callback: FrameRequestCallback) =>
    setTimeout(() => callback(performance.now()), 16));

globalThis.cancelAnimationFrame =
  globalThis.cancelAnimationFrame ??
  ((handle: number) => clearTimeout(handle));

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    addEventListener: () => {},
    addListener: () => {},
    dispatchEvent: () => false,
    matches: false,
    media: query,
    onchange: null,
    removeEventListener: () => {},
    removeListener: () => {},
  }),
});
