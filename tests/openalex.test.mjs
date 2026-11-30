import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pickMetrics } from '../src/lib/openalex.mjs';

const author = JSON.parse(
  readFileSync(new URL('./fixtures/openalex-author.json', import.meta.url), 'utf8'),
);

test('pickMetrics extrai h-index, citações e nº de trabalhos', () => {
  assert.deepEqual(pickMetrics(author), { hIndex: 2, citations: 14, works: 6 });
});

test('pickMetrics tolera campos ausentes', () => {
  assert.deepEqual(pickMetrics({}), { hIndex: null, citations: null, works: null });
  assert.deepEqual(pickMetrics(null), { hIndex: null, citations: null, works: null });
});

test('mostCitedDoi devolve o DOI com mais citações', async () => {
  const { mostCitedDoi } = await import('../src/lib/openalex.mjs');
  assert.equal(mostCitedDoi({ 'a': 8, 'b': 5, 'c': 0 }), 'a');
  assert.equal(mostCitedDoi({}), null);
  assert.equal(mostCitedDoi({ 'a': 0 }), null);
});

test('withApiKey só acrescenta a chave quando ela existe', async () => {
  const { withApiKey } = await import('../src/lib/openalex.mjs');
  assert.equal(withApiKey('https://x/a?b=1', ''), 'https://x/a?b=1');
  assert.equal(withApiKey('https://x/a?b=1', null), 'https://x/a?b=1');
  assert.equal(withApiKey('https://x/a?b=1', 'k y'), 'https://x/a?b=1&api_key=k%20y');
  assert.equal(withApiKey('https://x/a', 'k'), 'https://x/a?api_key=k');
});
