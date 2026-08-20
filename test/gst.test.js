import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateGstNumber } from '../dist/index.es.js';

test('accepts a valid GSTIN (Google India)', () => {
  const result = validateGstNumber('27AAGCG4576J1Z6');
  assert.equal(result.result, true);
  assert.equal(result.type, 'GST');
});

test('accepts valid GSTINs across multiple states (Indian Oil)', () => {
  const validGstins = [
    '37AAACI1681G2ZN',
    '38AAALS7119L1ZH',
    '35AAACI1681G1ZS',
    '12AAACI1681G1Z0',
    '29AAACI1681G1ZL',
  ];
  for (const gstin of validGstins) {
    assert.equal(validateGstNumber(gstin).result, true, `expected ${gstin} to be valid`);
  }
});

test('lowercases input are normalized before validation', () => {
  const result = validateGstNumber('27aagcg4576j1z6');
  assert.equal(result.result, true);
  assert.equal(result.input, '27AAGCG4576J1Z6');
});

test('rejects a GSTIN with the wrong length', () => {
  const result = validateGstNumber('123412341234');
  assert.equal(result.result, false);
  assert.match(result.message, /15 characters/);
});

test('rejects a GSTIN that does not match the expected format', () => {
  const result = validateGstNumber('47AAGCG4576J1A6');
  assert.equal(result.result, false);
  assert.match(result.message, /not valid/);
});

test('rejects a GSTIN with an incorrect checksum digit', () => {
  const result = validateGstNumber('27AAGCG4576J1Z8');
  assert.equal(result.result, false);
  assert.match(result.message, /Checksum validation failed/);
});
