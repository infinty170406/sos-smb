import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

test('la page correspond au fichier HTML fourni', async () => {
  const capture = await readFile('index.html');
  const empreinte = createHash('sha256').update(capture).digest('hex');
  assert.equal(empreinte, '7691618f8db33bbd8c57943b29a7a25f8f570f22fe9342389ed10dd92d8c74a6');
});

test('la compilation conserve les octets de la capture', async () => {
  const source = await readFile('index.html');
  const production = await readFile('dist/index.html');
  assert.deepEqual(production, source);
});
