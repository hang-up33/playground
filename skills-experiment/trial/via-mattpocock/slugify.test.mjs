import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from './slugify.mjs';

test('turns a plain phrase into a hyphenated slug', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('drops punctuation and collapses messy whitespace without leftover hyphens', () => {
  assert.equal(slugify('  Hello,   World!!  '), 'hello-world');
});
