import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validatePanNumber } from '../dist/index.es.js';

test('accepts a valid PAN, trimming and uppercasing it', () => {
  const result = validatePanNumber(' exdpb4910a ');
  assert.equal(result.result, true);
  assert.equal(result.input, 'EXDPB4910A');
  assert.equal(result.type, 'PAN');
});

test('rejects a PAN with the wrong length', () => {
  const result = validatePanNumber('EXDPB491');
  assert.equal(result.result, false);
  assert.match(result.message, /10 digit/);
});

test('rejects a PAN that does not match the AAAAA9999A pattern', () => {
  const result = validatePanNumber('EXDPB49100');
  assert.equal(result.result, false);
  assert.match(result.message, /not valid/);
});
