#!/usr/bin/env node
// Builds the React, Vue and plain SVG packages from icons/ and icons.json (ICN-159):
//   node scripts/packages/build.mjs            all packages
//   node scripts/packages/build.mjs react      one package (react, vue or icons)
// Output goes to packages/<framework>/dist, and to packages/icons for the SVG package (not committed). Fails on an icon that is not listed, is not valid,
// or whose component name clashes with another. Sharp icons never come near this: it only reads icons/.
import fs from 'node:fs';
import path from 'node:path';
import { FRAMEWORKS, writePackage } from './emit.mjs';
import { findNameClash } from './naming.mjs';
import { parseIcon } from './svg.mjs';

const root = path.resolve(import.meta.dirname, '..', '..');

export function loadIcons(rootDir = root) {
  const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'icons.json'), 'utf8'));
  const problems = [];
  const icons = [];
  for (const icon of manifest.icons) {
    try {
      icons.push({ name: icon.name, nodes: parseIcon(fs.readFileSync(path.join(rootDir, 'icons', icon.file), 'utf8')) });
    } catch (e) {
      problems.push(`${icon.name}: ${e.message}`);
    }
  }
  const clash = findNameClash(icons.map((i) => i.name));
  if (clash) problems.push(`component name ${clash.exported} is used by both ${clash.slugs.join(' and ')}`);
  return { version: manifest.version, icons, problems };
}

/** The SVG package: the published icon files and the manifest, byte for byte. Icons that are not listed stay out. */
export function writeSvgPackage(rootDir, pkgDir) {
  const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'icons.json'), 'utf8'));
  const out = path.join(pkgDir, 'icons');
  fs.rmSync(out, { recursive: true, force: true }); // no leftovers of renamed or removed icons
  fs.mkdirSync(out, { recursive: true });
  for (const { file } of manifest.icons) fs.copyFileSync(path.join(rootDir, 'icons', file), path.join(out, file));
  fs.copyFileSync(path.join(rootDir, 'icons.json'), path.join(pkgDir, 'icons.json'));
  return manifest.icons.length;
}

function main() {
  const wanted = process.argv.slice(2);
  const all = [...FRAMEWORKS, 'icons'];
  const packages = wanted.length ? wanted : all;
  for (const p of packages) if (!all.includes(p)) throw new Error(`unknown package "${p}" (use ${all.join(', ')})`);
  const { version, icons, problems } = loadIcons();
  if (problems.length) {
    console.error(`${problems.length} problem(s):\n- ${problems.slice(0, 20).join('\n- ')}`);
    process.exit(1);
  }
  for (const p of packages) {
    const pkgDir = path.join(root, 'packages', p);
    const svg = p === 'icons';
    const count = svg ? writeSvgPackage(root, pkgDir) : writePackage(p, icons, path.join(pkgDir, 'src'), path.join(pkgDir, 'dist'));
    fs.copyFileSync(path.join(root, 'LICENSE'), path.join(pkgDir, 'LICENSE')); // npm ships the licence from the package folder
    console.log(`@mojilibrary/${p}: ${count} icons written to packages/${p}/${svg ? 'icons' : 'dist'} (icons version ${version})`);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) main();
