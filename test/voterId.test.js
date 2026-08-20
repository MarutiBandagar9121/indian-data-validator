import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateVoterId } from '../dist/index.es.js';

test('accepts a valid EPIC number, trimming and uppercasing it', () => {
  const result = validateVoterId(' abc1234567 ');
  assert.equal(result.result, true);
  assert.equal(result.input, 'ABC1234567');
  assert.equal(result.type, 'VOTER_ID');
});

test('rejects an EPIC number with the wrong length', () => {
  const result = validateVoterId('ABC123456');
  assert.equal(result.result, false);
  assert.match(result.message, /10 characters/);
});

test('rejects an EPIC number not matching 3 letters + 7 digits', () => {
  const result = validateVoterId('AB1234567C');
  assert.equal(result.result, false);
  assert.match(result.message, /not valid/);
});
