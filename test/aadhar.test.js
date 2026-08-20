import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ValidateAadhar } from '../dist/index.es.js';

test('accepts a valid Aadhaar number with spaces', () => {
  const result = ValidateAadhar('7014 2424 2674');
  assert.equal(result.result, true);
  assert.equal(result.input, '701424242674');
  assert.equal(result.type, 'AADHAR');
});

test('accepts a valid Aadhaar number passed as a number', () => {
  const result = ValidateAadhar(701424242674);
  assert.equal(result.result, true);
});

test('rejects an Aadhaar number with the wrong length', () => {
  const result = ValidateAadhar('12345');
  assert.equal(result.result, false);
  assert.match(result.message, /12 digit/);
});

test('rejects an Aadhaar number containing non-digit characters', () => {
  const result = ValidateAadhar('70142424267A');
  assert.equal(result.result, false);
  assert.match(result.message, /only contain digits/);
});

test('rejects an Aadhaar number that fails the Verhoeff checksum', () => {
  const result = ValidateAadhar('701424242675');
  assert.equal(result.result, false);
  assert.match(result.message, /Checksum validation failed/);
});
