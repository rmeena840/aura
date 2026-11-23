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

  const localAssets = [...html.matchAll(/(?:src|href)="((?:\.|\/aura)\/assets\/[^"]+)"/g)]
    .map(([, assetPath]) => assetPath);

  assert.equal(localAssets.length, 2, 'Expected one built script and one stylesheet.');

  localAssets.forEach((assetPath) => {
    const relativeAsset = assetPath.replace(/^(?:\.|\/aura)\//, '');
    assert.ok(
      existsSync(resolve(outputDirectory, relativeAsset)),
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
  assert.equal((html.match(/data-scroll-scene/g) ?? []).length, 1);
  ['hero', 'approach', 'practitioner'].forEach((target) => {
    assert.match(html, new RegExp(`data-scene-target="${target}"`));
  });
  assert.doesNotMatch(html, /data-scene-rail|doctor-card__/);
  assert.match(html, /class="doctor-visual"/);
  assert.match(html, /class="doctor-visual__medicine" data-scene-target="practitioner"/);
  assert.doesNotMatch(
    html,
    /doctor-card__caption|doctor-card__rule|doctor-card__number/,
    'The practitioner visual should contain only the medicine.',
  );
  assert.match(html, /src="\.\/approach-medicine\.svg"/);
  assert.match(html, /src="\.\/practitioner-medicine\.svg"/);
  assert.ok(existsSync(resolve(outputDirectory, 'approach-medicine.svg')));
  assert.ok(existsSync(resolve(outputDirectory, 'practitioner-medicine.svg')));

  assert.match(html, /9:30 AM - 12:30 PM/);
  assert.match(html, /7:00 PM - 9:00 PM/);
  assert.match(html, /Diabetes/);
  assert.match(html, /Blood Pressure/);
  assert.match(html, /Cholesterol/);
  assert.match(html, /Dr\. Jyoti Kanwat/);
  assert.match(html, /B\.H\.M\.S\./);
  assert.match(html, /Reg\. No\. 8955/);
  assert.match(html, /href="tel:8003510073"/);
  assert.match(html, /href="https:\/\/maps\.app\.goo\.gl\/PMdwdZ1W32cDrYLd8"/);
  assert.match(html, /href="https:\/\/www\.instagram\.com\/aurahomoeos\/"/);

  const practitionerMedicine = readFileSync(
    resolve(outputDirectory, 'practitioner-medicine.svg'),
    'utf8',
  );
  assert.doesNotMatch(
    practitionerMedicine,
    /fill="#355545"/,
    'The practitioner medicine should not have a solid inner label.',
  );
});
