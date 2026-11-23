import assert from 'node:assert/strict';
import test from 'node:test';
import { getDocumentScrollProgress } from '../src/scroll-progress.js';

test('maps document top, midpoint, and bottom to normalized progress', () => {
  assert.equal(getDocumentScrollProgress(0, 1000, 200), 0);
  assert.equal(getDocumentScrollProgress(400, 1000, 200), 0.5);
  assert.equal(getDocumentScrollProgress(800, 1000, 200), 1);
});

test('returns zero when the document has no scrollable range', () => {
  assert.equal(getDocumentScrollProgress(0, 200, 200), 0);
  assert.equal(getDocumentScrollProgress(0, 100, 200), 0);
});

test('clamps negative and beyond-bottom scroll offsets', () => {
  assert.equal(getDocumentScrollProgress(-20, 1000, 200), 0);
  assert.equal(getDocumentScrollProgress(1000, 1000, 200), 1);
});
