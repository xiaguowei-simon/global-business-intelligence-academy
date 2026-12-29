import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');

test('dist/index.html exists and uses relative paths safe for GitHub Pages subpath hosting', () => {
  const indexPath = path.join(distDir, 'index.html');
  assert.ok(fs.existsSync(indexPath), 'Expected dist/index.html to exist after production build');

  const html = fs.readFileSync(indexPath, 'utf8');
  assert.match(html, /<html/i, 'Entry HTML must contain <html> tag');
  assert.match(html, /<title>Global Business Intelligence Academy/i, 'Entry HTML must contain expected title');
  assert.doesNotMatch(
    html,
    /(src|href)=["']\/assets\//i,
    'Built index.html must not contain root-absolute /assets/ URLs that break on GitHub Pages subpath'
  );
  assert.match(html, /manifest\.webmanifest/i, 'Entry HTML must reference PWA manifest');
});

test('PWA manifest and service worker exist in dist and are valid', () => {
  const manifestPath = path.join(distDir, 'manifest.webmanifest');
  const swPath = path.join(distDir, 'sw.js');

  assert.ok(fs.existsSync(manifestPath), 'dist/manifest.webmanifest must exist');
  assert.ok(fs.existsSync(swPath), 'dist/sw.js must exist');

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.name, 'Global Business Intelligence Academy');
  assert.equal(manifest.start_url, './');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2, 'Manifest must define icons');

  for (const icon of manifest.icons) {
    const cleanRel = icon.src.replace(/^\.\//, '');
    assert.ok(fs.existsSync(path.join(distDir, cleanRel)), `Icon file missing in dist: ${cleanRel}`);
  }
});
