import assert from 'node:assert/strict';
import test from 'node:test';
import { observeNearViewport } from './deferred-section.mjs';

test('loads once an observed section approaches the viewport', () => {
  let callback;
  let observed;
  let disconnected = false;
  let receivedOptions;
  class FakeObserver {
    constructor(cb, options) {
      callback = cb;
      receivedOptions = options;
    }
    observe(target) { observed = target; }
    disconnect() { disconnected = true; }
  }
  const target = {};
  let loads = 0;

  const cleanup = observeNearViewport(target, () => { loads += 1; }, {
    IntersectionObserver: FakeObserver,
  });

  assert.equal(observed, target);
  assert.deepEqual(receivedOptions, { rootMargin: '600px 0px' });
  callback([{ isIntersecting: false }]);
  assert.equal(loads, 0);
  callback([{ isIntersecting: true }]);
  callback([{ isIntersecting: true }]);
  assert.equal(loads, 1);
  assert.equal(disconnected, true);
  cleanup();
});

test('loads immediately in browsers without IntersectionObserver', () => {
  let loads = 0;
  observeNearViewport({}, () => { loads += 1; }, { IntersectionObserver: undefined });
  assert.equal(loads, 1);
});

test('cleanup disconnects before the section becomes visible', () => {
  let disconnected = false;
  class FakeObserver {
    constructor() {}
    observe() {}
    disconnect() { disconnected = true; }
  }

  const cleanup = observeNearViewport({}, () => {}, { IntersectionObserver: FakeObserver });
  cleanup();
  assert.equal(disconnected, true);
});
