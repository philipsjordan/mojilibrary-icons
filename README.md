<p align="center">
  <a href="https://mojilibrary.com"><img src=".github/assets/banner.png" alt="Moji Library: 1,000+ open-source icons. Free for SVG, React and Vue." width="100%"></a>
</p>

<p align="center">
  <a href="https://mojilibrary.com/icons"><b>Browse the icons</b></a>
  &nbsp;·&nbsp; <a href="https://mojilibrary.com/changelog">Changelog</a>
  &nbsp;·&nbsp; <a href="https://github.com/philipsjordan/mojilibrary-icons/issues/new?template=icon-request.yml">Request an icon</a>
  &nbsp;·&nbsp; <a href="https://github.com/philipsjordan/mojilibrary-icons/issues/new?template=icon-issue.yml">Report a problem</a>
  &nbsp;·&nbsp; <a href="https://x.com/mojilibrary">X</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@mojilibrary/react"><img src="https://img.shields.io/npm/v/%40mojilibrary%2Freact?label=react&labelColor=141416&color=d83f21" alt="React package version"></a>
  <a href="https://www.npmjs.com/package/@mojilibrary/vue"><img src="https://img.shields.io/npm/v/%40mojilibrary%2Fvue?label=vue&labelColor=141416&color=d83f21" alt="Vue package version"></a>
  <a href="https://www.npmjs.com/package/@mojilibrary/icons"><img src="https://img.shields.io/npm/v/%40mojilibrary%2Ficons?label=svg&labelColor=141416&color=d83f21" alt="SVG package version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-d83f21?labelColor=141416" alt="MIT licence"></a>
</p>

# Moji icons

An open-source icon set with one cohesive style: rounded outlines on a 24x24 grid with a 2px stroke. Free to use, also in commercial work, under the MIT licence.

> Beta. The set is still growing.

## Quick start

**No code:** open [mojilibrary.com/icons](https://mojilibrary.com/icons), pick an icon and copy it as SVG, JSX, React, Vue, Svelte and more. You can set the size, stroke width and colour first.

**React**

```sh
npm install @mojilibrary/react
```

```jsx
import { ArrowUp } from '@mojilibrary/react';

<ArrowUp size={20} strokeWidth={2} title="Up" />
```

**Vue**

```sh
npm install @mojilibrary/vue
```

```vue
<script setup>
import { ArrowUp } from '@mojilibrary/vue';
</script>

<template>
  <ArrowUp :size="20" :stroke-width="2" title="Up" />
</template>
```

Each icon is its own component, so your app only ships the ones you use (one icon is under 1 KB). They work with Vite, Next.js and Nuxt, including server rendering.

**SVG files, without a framework**

```sh
npm install @mojilibrary/icons
```

```js
// With a bundler such as Vite, as inline SVG
import arrowUp from '@mojilibrary/icons/icons/arrow-up.svg?raw';

document.querySelector('#up').innerHTML = arrowUp;
```

You can also take the files straight from [`icons/`](icons/), for example [`icons/arrow-up.svg`](icons/arrow-up.svg). They use `currentColor`, so an inline icon takes the text colour of wherever you put it.

```html
<!-- Any HTML: the SVG inline takes the text colour -->
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
     stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- paste the shapes from icons/arrow-up.svg -->
</svg>
```

Icon names are lower-case with dashes (`arrow-up`); the component name is the same in PascalCase (`ArrowUp`). The full list, with categories and search keywords, is in [`icons.json`](icons.json).

## Contents

- `icons/`: the free SVG icons (MIT)
- `icons.json`: the manifest of published icons
- `scripts/`: validation and build scripts
- `packages/`: the React, Vue and SVG packages (`@mojilibrary/react`, `@mojilibrary/vue`, `@mojilibrary/icons`), generated from the icons and published to npm with each icon release

Paid style modules are not in this repository.

## Manifest

`icons.json` lists the icons that are published (reviewed and ready), with their display name, category, tags, aliases and keywords. The website builds from it, so an SVG that is not listed does not appear on the site. CI checks the manifest against the `icons/` folder (`node scripts/validate-manifest.mjs`).

Each icon has `added`, the version it first shipped in (a renamed icon keeps the version of its old name). The top-level `releases` map holds the date of every release that added icons, for example `{ "0.3.0": "2026-10-05" }`. The website shows a small "New" dot on the icons from the newest icon-adding release, for 30 days after its date; a release that adds no icons does not change that.

## Found a problem, or want an icon?

- [**Icon issue**](https://github.com/philipsjordan/mojilibrary-icons/issues/new?template=icon-issue.yml): something is wrong with an existing icon
- [**Icon request**](https://github.com/philipsjordan/mojilibrary-icons/issues/new?template=icon-request.yml): ask for a new icon

Want to help? Read [CONTRIBUTING.md](CONTRIBUTING.md). For security problems, see [SECURITY.md](SECURITY.md).

## Versioning

One version for the whole library, following semver:

- Major: breaking changes (icon renamed or removed, grid or stroke spec change)
- Minor: new icons
- Patch: fixes

## Licence

MIT, see [LICENSE](LICENSE).
