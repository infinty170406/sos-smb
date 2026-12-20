import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

test('la référence conserve le HTML fourni', async () => {
  const capture = await readFile('reference/StrongMinds_Accueil.html');
  assert.equal(
    createHash('sha256').update(capture).digest('hex'),
    '7691618f8db33bbd8c57943b29a7a25f8f570f22fe9342389ed10dd92d8c74a6',
  );
});

test('la compilation conserve la capture nécessaire à React', async () => {
  const source = await readFile('reference/StrongMinds_Accueil.html');
  assert.deepEqual(await readFile('dist/capture-originale.html'), source);
  const html = await readFile('dist/index.html', 'utf8');
  assert.match(html, /<title>SOS SMB — Santé mentale et bien-être pour tous<\/title>/);
  assert.match(html, /type="module"/);
  assert.doesNotMatch(html, /CAPTURE_HEAD/);
});
