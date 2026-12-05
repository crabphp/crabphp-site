import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('homepage "On this page" lists every h2 section in order, and nothing else', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const aside = html.match(/<aside class="toc-rail home-toc"[\s\S]*?<\/aside>/)?.[0];
  assert.ok(aside, 'missing homepage table of contents');
  const links = [...aside.matchAll(/<a href="#([^"]+)">/g)].map((match) => match[1]);
  const sections = [...html.matchAll(/<h2 id="([^"]+)">/g)].map((match) => match[1]);
  assert.deepEqual(links, sections);
});
