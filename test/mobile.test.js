import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateIndianMobileNumber } from '../dist/index.es.js';

test('accepts a plain 10-digit mobile number', () => {
  const result = validateIndianMobileNumber('9876543210');
  assert.equal(result.result, true);
  assert.equal(result.input, '9876543210');
  assert.equal(result.type, 'PHONE');
});

test('accepts a number with a +91 country code and spaces', () => {
  const result = validateIndianMobileNumber('+91 98765 43210');
  assert.equal(result.result, true);
  assert.equal(result.input, '9876543210');
});

test('accepts a number with a bare 91 prefix', () => {
  const result = validateIndianMobileNumber('919876543210');
  assert.equal(result.result, true);
  assert.equal(result.input, '9876543210');
});

test('accepts a number with a leading 0 (STD-style) prefix', () => {
  const result = validateIndianMobileNumber('09876543210');
  assert.equal(result.result, true);
  assert.equal(result.input, '9876543210');
});

test('does not misinterpret a genuine 10-digit number starting with 91', () => {
  const result = validateIndianMobileNumber('9198765432');
  assert.equal(result.result, true);
  assert.equal(result.input, '9198765432');
});

test('accepts a number passed as a numeric type', () => {
  const result = validateIndianMobileNumber(9876543210);
  assert.equal(result.result, true);
});

test('rejects a number with the wrong length', () => {
  const result = validateIndianMobileNumber('98765');
  assert.equal(result.result, false);
  assert.match(result.message, /10 digits/);
});

test('rejects a number that does not start with 6-9', () => {
  const result = validateIndianMobileNumber('1234567890');
  assert.equal(result.result, false);
  assert.match(result.message, /start with/);
});

test('rejects a number containing non-digit characters', () => {
  const result = validateIndianMobileNumber('98765abc10');
  assert.equal(result.result, false);
  assert.match(result.message, /only contain digits/);
});
