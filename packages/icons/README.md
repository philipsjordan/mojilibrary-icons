# @mojilibrary/icons

Moji icons as plain SVG files. No framework, no code, no dependencies.

```sh
npm install @mojilibrary/icons
```

Using React or Vue? `@mojilibrary/react` and `@mojilibrary/vue` have the same icons as components.

## What is in it

- `icons/<name>.svg`: one file per icon, 24 by 24. Strokes use `currentColor`, so an icon placed inline takes the text colour around it.
- `icons.json`: every icon with its display name, category, tags, aliases and keywords, for building a search.

## Use

With a bundler such as Vite, as inline SVG:

```js
import arrowUp from '@mojilibrary/icons/icons/arrow-up.svg?raw';

document.querySelector('#up').innerHTML = arrowUp;
```

In Node, to read an icon or the index:

```js
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const require = createRequire(import.meta.url);
const svg = readFileSync(require.resolve('@mojilibrary/icons/icons/arrow-up.svg'), 'utf8');
const { icons } = require('@mojilibrary/icons/icons.json');
```

From a CDN, with a version so it never changes under you:

```html
<img src="https://cdn.jsdelivr.net/npm/@mojilibrary/icons@VERSION/icons/arrow-up.svg" width="24" height="24" alt="">
```

An icon in an `<img>` is always black. Place it inline to colour it.

For design tools and scripts that read a folder of SVG files, use `node_modules/@mojilibrary/icons/icons`.

Browse the icons at [mojilibrary.com](https://mojilibrary.com). MIT licensed.
