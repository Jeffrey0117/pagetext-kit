'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Pages import { fill } from 'pagetext-kit'. Bundlers pick the "browser" entry, which
// must not pull in the checker (node:fs, typescript) or the page bundle breaks.
test('the browser entry has fill and parts and no Node modules', () => {
  const pkg = require('../package.json');
  const file = path.join(__dirname, '..', pkg.browser);
  const source = fs.readFileSync(file, 'utf8');
  assert.doesNotMatch(source, /require\(/);
  const entry = require(file);
  assert.equal(entry.fill('共 {n} 堂', { n: 3 }), '共 3 堂');
  assert.deepEqual(entry.parts('a {x} b', { x: 1 }), ['a ', 1, ' b']);
});

test('the main entry still offers fill, parts and check', () => {
  const main = require('..');
  assert.equal(typeof main.fill, 'function');
  assert.equal(typeof main.parts, 'function');
  assert.equal(typeof main.check, 'function');
});
