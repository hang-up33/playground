import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from './slugify.mjs';

test('lowercases and joins words with a hyphen', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('strips punctuation', () => {
  assert.equal(slugify('Hello, World!'), 'hello-world');
});

test('collapses repeated separators and trims leading/trailing hyphens', () => {
  assert.equal(slugify('  Hello   World!!  '), 'hello-world');
});
