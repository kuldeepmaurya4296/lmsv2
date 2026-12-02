// Comprehensive Promise.withResolvers polyfill
if (typeof Promise.withResolvers !== 'function') {
  Object.defineProperty(Promise, 'withResolvers', {
    value: function() {
      let resolve, reject;
      const promise = new Promise((res, rej) => {
        resolve = res;
        reject = rej;
      });
      return { promise, resolve, reject };
    },
    writable: false,
    enumerable: false,
    configurable: false
  });
}

// Export for direct import if needed
export function withResolvers() {
  return Promise.withResolvers();
}

// Ensure global availability
if (typeof globalThis !== 'undefined') {
  globalThis.Promise = Promise;
}

// Optional: Add to window for browser environments
if (typeof window !== 'undefined') {
  window.Promise = Promise;
}
