import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('production output contains the site and resolvable relative assets', () => {
  const outputDirectory = resolve(projectRoot, 'dist');
  const htmlPath = resolve(outputDirectory, 'index.html');

  assert.ok(existsSync(htmlPath), 'Run npm run build before checking production output.');

  const html = readFileSync(htmlPath, 'utf8');
  assert.match(html, /<title>Aura Homoeos \| A Journey to Better Health<\/title>/);

  const localAssets = [...html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)]
    .map(([, assetPath]) => assetPath);

  assert.equal(localAssets.length, 2, 'Expected one built script and one stylesheet.');

  localAssets.forEach((assetPath) => {
    assert.ok(
      existsSync(resolve(outputDirectory, assetPath.slice(2))),
      `Built asset does not exist: ${assetPath}`,
    );
  });

  const brandImages = [...html.matchAll(/<img\b[^>]*class="brand__mark"[^>]*>/g)]
    .map(([image]) => image);
  assert.equal(brandImages.length, 2, 'Expected a clinic mark in the header and footer.');
  brandImages.forEach((image) => {
    assert.match(image, /src="\.\/aura-mark\.svg"/);
    assert.match(image, /alt=""/);
  });
  assert.match(html, /<link rel="icon" href="\.\/aura-mark\.svg" type="image\/svg\+xml" \/>/);
  assert.ok(existsSync(resolve(outputDirectory, 'aura-mark.svg')));
  assert.match(html, /src="\.\/hero-plant\.svg"/);
  assert.ok(existsSync(resolve(outputDirectory, 'hero-plant.svg')));
  assert.match(html, /data-scroll-scene/);
  assert.match(html, /src="\.\/remedy-vial\.svg"/);
  assert.ok(existsSync(resolve(outputDirectory, 'remedy-vial.svg')));
});
