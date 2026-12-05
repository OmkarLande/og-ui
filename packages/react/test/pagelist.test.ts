import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageList } from '../src/util.ts';

test('pageList', () => {
  assert.deepEqual(pageList(1, 1), [1]);
  assert.deepEqual(pageList(1, 3), [1, 2, 3]);
  assert.deepEqual(pageList(1, 20), [1, 2, 'gap', 20]);
  assert.deepEqual(pageList(6, 20), [1, 'gap', 5, 6, 7, 'gap', 20]);
  assert.deepEqual(pageList(3, 20), [1, 2, 3, 4, 'gap', 20]);
  assert.deepEqual(pageList(20, 20), [1, 'gap', 19, 20]);
  assert.deepEqual(pageList(6, 20, 2), [1, 'gap', 4, 5, 6, 7, 8, 'gap', 20]);
});
