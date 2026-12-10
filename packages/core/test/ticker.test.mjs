import assert from 'node:assert/strict';
import { test } from 'node:test';
import { animateTicker, parseTicker } from '../src/js/og-ui.js';

test('parseTicker keeps prefix, separators, decimals and suffix', () => {
  assert.deepEqual(parseTicker('₹12,800'), { prefix: '₹', value: 12800, decimals: 0, grouped: true, suffix: '' });
  assert.deepEqual(parseTicker('99.9%'), { prefix: '', value: 99.9, decimals: 1, grouped: false, suffix: '%' });
  assert.deepEqual(parseTicker('392 pairs'), { prefix: '', value: 392, decimals: 0, grouped: false, suffix: ' pairs' });
  assert.equal(parseTicker('none'), null);
});

test('animateTicker falls back immediately for non-numeric strings', () => {
  const el = { textContent: '' };
  const stop = animateTicker(el, 0, 'N/A');
  assert.equal(el.textContent, 'N/A');
  assert.equal(typeof stop, 'function');
  stop();
});
