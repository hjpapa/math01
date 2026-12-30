/** Print the geometry needed by districts.py, before any additions are applied. */
import { readFile } from 'node:fs/promises';
import { inflateSync } from 'node:zlib';
import { createServer } from 'vite';

const key = process.argv[2];
if (!['west', 'spa', 'river', 'lake'].includes(key)) throw new Error('Choose a course');
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
});
try {
  const { decodeSurvey } = await vite.ssrLoadModule('/src/world/pack.ts');
  const raw = await readFile('public/world/' + key + '/base.bin');
  const { houses, origin, route, path, lanes, water } = decodeSurvey(inflateSync(raw));
  process.stdout.write(
    JSON.stringify({ houses, origin, route, path, lanes, water }, (_, value) =>
      value instanceof Float32Array ? Array.from(value, (v) => Math.round(v * 10) / 10) : value,
    ),
  );
} finally {
  await vite.close();
}
