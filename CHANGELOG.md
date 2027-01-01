# Changelog

All notable changes to the icon set. One version for the whole library, following semver (see the README): major for breaking changes, minor for new icons, patch for fixes.

## 0.9.0 - 2027-01-01

**1254 icons (+36).** Links, keys and space: 12 icons for each, including a new `space` category. The plain SVG files are now on npm too, as `@mojilibrary/icons`.

### Added (36)

- Link (12): `folder-link`, `file-link`, `clipboard-link`, `mail-link`, `chat-link`, `calendar-link`, `receipt-link`, `credit-card-link`, `user-link`, `cloud-link`, `database-link`, `shopping-bag-link`
- Keys and controls (12): `command`, `option`, `shift`, `control`, `caps-lock`, `backspace`, `tab-key`, `space-key`, `eject`, `zoom-in`, `zoom-out`, `text-cursor`
- Space and science (12): `planet`, `ufo`, `atom`, `orbit`, `planet-sparkle`, `planet-pin`, `planet-search`, `planet-plus`, `planet-lock`, `planet-edit`, `planet-off`, `alien`

### Packages

- New: `@mojilibrary/icons`, every icon as a plain SVG file, for projects without React or Vue.

## 0.8.2 - 2026-12-25

**1218 icons (+12).** Requests and Christmas: six icons people asked for, and six for the holidays.

### Added (12)

- Requests (6): `gpu`, `ram-stick`, `plug`, `hammer`, `unlink`, `bolt`
- Christmas (6): `candy-cane`, `ribbon-bow`, `ornament-stripes`, `ornament-zigzag`, `christmas-stocking`, `christmas-bell`

## 0.8.1 - 2026-12-19

**1206 icons (+98).** The big sweep: 1004 of the 1108 icons are redrawn to the new 1.0 spec, and 98 modifier icons join the set, 69 of them with the AI sparkle. Icon names are unchanged.

### Added (98)

- AI sparkle (69): `blur-sparkle`, `book-open-sparkle`, `book-sparkle`, `bug-sparkle`, `calculator-sparkle`, `camera-sparkle`, `clapperboard-sparkle`, `code-block-sparkle`, `code-sparkle`, `collage-sparkle`, `color-swatch-sparkle`, `component-sparkle`, `contrast-sparkle`, `crop-sparkle`, `curves-sparkle`, `dashboard-sparkle`, `equalizer-sparkle`, `eraser-sparkle`, `eye-dropper-sparkle`, `eye-sparkle`, `film-sparkle`, `filter-sparkle`, `flask-sparkle`, `globe-sparkle`, `gradient-sparkle`, `home-sparkle`, `hue-sparkle`, `inbox-sparkle`, `kanban-sparkle`, `keyboard-sparkle`, `lamp-sparkle`, `laptop-sparkle`, `lasso-sparkle`, `layout-sparkle`, `map-pin-sparkle`, `map-sparkle`, `mask-sparkle`, `megaphone-sparkle`, `mic-sparkle`, `monitor-sparkle`, `music-sparkle`, `navigation-sparkle`, `node-select-sparkle`, `opacity-sparkle`, `paint-bucket-sparkle`, `palette-sparkle`, `pen-path-sparkle`, `phone-sparkle`, `puzzle-sparkle`, `saturation-sparkle`, `scan-sparkle`, `scan-text-sparkle`, `screen-cursor-sparkle`, `search-sparkle`, `server-sparkle`, `settings-sparkle`, `shopping-cart-sparkle`, `smartphone-sparkle`, `sound-wave-sparkle`, `store-sparkle`, `table-sparkle`, `tag-sparkle`, `target-sparkle`, `terminal-sparkle`, `theme-sparkle`, `vector-sparkle`, `video-sparkle`, `warp-sparkle`, `wireframe-sparkle`
- Attachment (3): `credit-card-attachment`, `shield-attachment-2`, `user-attachment`
- Transfer (4): `cloud-transfer`, `credit-card-transfer`, `database-transfer`, `user-transfer`
- Share (5): `cloud-share`, `file-share`, `receipt-share`, `shopping-bag-share`, `user-share`
- Reply (6): `bell-reply`, `calendar-reply`, `clipboard-reply`, `file-reply`, `folder-reply`, `user-reply`
- Forward (2): `clipboard-forward`, `file-forward`
- Code (4): `bell-code`, `calendar-code`, `database-code`, `shield-code-2`
- Data (5): `calendar-data`, `credit-card-data`, `mail-data`, `receipt-data`, `shopping-bag-data`

### Changed

- 1004 icons redrawn to the 1.0 spec: 2px live strokes with round caps and joins on the 0.5 grid, corner radii taken from each base, size classes (squares fill 20, circles 21, scan frames 20, diamonds and hexagons a little bigger), halfway optical centring, and modifiers cut 4 from the base with live corners. Glyphs that are shared (lock, plus, check, sparkle, user badge) are the same size everywhere.
- Bigger icons where they looked small: `refresh` and `refresh-2`, the seven `scan` icons, the thirteen `diamond-shape` icons, `hexagon` and the status icons, and `underline`.
- Redrawn: `snowflake`, `flame`, `bike`, `bot`, `shopping-cart`, `headset` (new microphone), `paint-bucket` and `keyframe` (a half-filled diamond).
- Dots: the dice pips and the `color-swatch` dot are 3px hole dots, and stand-alone dots (percent, wifi, rss, cast, target, crosshair, focus, album, cctv, door, list bullets, scatter points, snow, drizzle, bowling holes) are now the stroke plus 0.5, so they stay visible at thin strokes. The dots in `i`, `!` and `?` stay as they were.
- Key modifier: a new diagonal key on all key icons (`user-key`, `credit-card-key`, `folder-key-1`, `folder-key-2`, `file-key`, `shield-key-1`, `shield-key-2`, `chat-key`, `mail-key`).
- Play: the small play triangle is filled and the same size everywhere (`folder-play`, `play-next`, `replay`, `cycle-current`, `cycle-next`, `cycle-upcoming`).
- `status-in-progress` and `status-in-review`: bigger inner fills with rounded corners.

### Fixed

- AI modifiers use the `-sparkle` suffix. The three older `-ai` icons (`edit-ai`, `quill-ai`, `chat-dictation-ai`) keep their names, since icon names are locked, and now also answer to `edit-sparkle`, `quill-sparkle` and `chat-dictation-sparkle` in search.
- `user-question`: the dot sat too close to the question mark. `battery-alert`: the stem now ends clear of the dot.
- Search: 32 aliases that were also another icon's name are removed, so a search no longer finds two icons for one word.
- `list` moves to the `text` category, next to `list-ordered` and `list-check`.

## 0.8.0 - 2026-12-18

**1108 icons (+36).** Sports, attachments and the editor toolbar: 12 icons for each, including a new `sports` category.

### Added (36)

- Sports: `basketball`, `tennis-ball`, `volleyball`, `baseball`, `american-football`, `golf-ball`, `ping-pong`, `soccer-field`, `basketball-court`, `tennis-court`, `bowling-ball`, `fishing-rod`
- Attachments and modifiers: `folder-attachment`, `file-attachment`, `clipboard-attachment`, `mail-attachment`, `chat-attachment`, `calendar-attachment`, `receipt-attachment`, `credit-card-connection`, `image-plus`, `image-edit`, `frame-lock`, `frame-sparkle`
- Editor: `bold`, `italic`, `underline`, `strikethrough`, `link`, `list-ordered`, `list-check`, `quote`, `table`, `code-block`, `typeface-sans`, `typeface-serif`

### Changed

- New category `sports` with 12 icons. `text` grows from 13 to 25 icons.
- AI sparkle modifier: a new sparkle with straighter, sharper points, same 5x5 size and spot. Applies to all 25 sparkle and AI modifiers: `alarm-clock-sparkle`, `bell-sparkle`, `calendar-sparkle`, `chat-dictation-ai`, `chat-sparkle`, `clipboard-sparkle`, `clipboard-text-sparkle`, `clock-sparkle`, `credit-card-sparkle`, `database-sparkle`, `edit-ai`, `file-sparkle`, `folder-sparkle`, `frame-sparkle`, `git-branch-sparkle`, `git-merge-sparkle`, `heart-sparkle`, `mail-sparkle`, `paintbrush-sparkle`, `quill-ai`, `receipt-sparkle`, `shield-sparkle-1`, `shield-sparkle-2`, `shopping-bag-sparkle` and `user-sparkle`.
- `cpu`: new base, a bigger chip body and core with shorter pins.

### Fixed

- Tag icons: the hole dot is fatter and now follows the stroke width (a 1px dot plus the icon's stroke, 3px at the default 2px). Applies to `tag`, `tag-check`, `tag-close`, `tag-minus`, `tag-plus`, `tag-search`, `tag-up`, `tag-down`, `tag-left` and `tag-right`.

## 0.7.0 - 2026-12-03

**1072 icons (+36).** Weather, transport and food: 12 icons for each, including a new `food` category.

### Added (36)

- Weather: `tornado`, `cloud-moon`, `cloud-moon-rain`, `cloud-hail`, `cloud-wind`, `cloud-lightning-rain`, `snowflake`, `rainbow`, `hurricane`, `moon-full`, `sunrise`, `sunset`
- Transport and travel: `tram`, `ev-charging`, `parking`, `road`, `steering-wheel`, `luggage`, `map-pin-check`, `map-pin-off`, `sailboat`, `helicopter`, `suitcase`, `van`
- Food and drink: `apple`, `banana`, `lemon`, `orange`, `carrot`, `steak`, `noodle-bowl`, `bread`, `ice-cream`, `cookie`, `beer-mug`, `cocktail`

### Changed

- New category `food` with 12 icons. `weather` grows from 18 to 30 icons and `transport` from 16 to 28.

## 0.6.0 - 2026-11-19

**1036 icons (+36).** Charts and music: 18 new chart types and 18 icons for players, playlists and audio gear. From this release on, icon names (slugs) are locked: they are not renamed or removed without a major version. The React and Vue packages, `@mojilibrary/react` and `@mojilibrary/vue`, are published with this version.

### Added (36)

- Chart types: `candle-chart`, `bell-curve`, `network-chart`, `donut-chart`, `histogram`, `stacked-bar-chart`, `heatmap`, `sparkline`, `treemap`, `sankey-chart`, `area-chart`, `scatter-chart`, `radar-chart`
- Bar charts: `hollow-bar-chart`, `hollow-bar-chart-up`, `hollow-bar-chart-down`
- Trends: `chart-up`, `chart-down`
- Music library: `music-note`, `artist`, `album`, `song`, `playlist`, `playlist-plus`, `play-next`, `lyrics`
- Player: `shuffle`, `repeat`, `repeat-one`, `replay`
- Notation: `treble-clef`
- Audio and gear: `speaker`, `equalizer`, `sound-wave`, `podcast`, `turntable`

### Changed

- The `chart` category grows from 7 to 25 icons and `media` from 34 to 52.
- The search words `song`, `album`, `speaker` and `equalizer` now find the new icons of the same name first. They are removed as aliases from `music`, `disc`, `volume` and `sliders`, which still have those words as keywords.

## 0.5.1 - 2026-11-09

**1000 icons (no change).** Fixes five icons from 0.5.0 that looked wrong on the website or in Figma.

### Fixed

- `opacity`, `palette`, `contrast`: they looked different on the website. The website draws every icon with round corners and a 2px outline on the whole SVG, and these three relied on defaults. The checker squares in `opacity` came out rounded, and the filled dots in `palette` and the filled half of `contrast` got a 2px outline and looked too big. The SVGs now say what they mean on their own, so they look the same everywhere.
- `anchor-handles`: the two handle lines now run into the centre square instead of stopping just short of it.
- `brightness`: one stripe in the right half of the core instead of two short stubs.

## 0.5.0 - 2026-11-08

**1000 icons (+50).** Design tools and image effects: boolean shapes, paths and anchors, easing curves, colour and paint, measuring, plus effects like blur and opacity.

### Added (50)

- Boolean: `union`, `subtract`, `intersect`, `exclude`, `flatten`
- Paths and anchors: `pen-path`, `node-select`, `vector`, `anchor-handles`, `anchor-add`, `anchor-remove`
- Easing: `ease-linear`, `ease-in`, `ease-out`, `ease-in-out`
- Effects: `gradient`, `contrast`, `opacity`, `blur`, `motion-blur`, `mask`
- Image adjustments: `brightness`, `saturation`, `hue`, `curves`
- Colour and paint: `color-swatch`, `palette`, `paint-bucket`, `paintbrush`, `paintbrush-sparkle`, `eye-dropper`
- Canvas and layout: `frame`, `frame-plus`, `zoom-fit`, `wireframe`, `pixel-grid`, `collage`, `theme`, `screen-cursor`
- Drawing and measuring: `set-square`, `compass`, `pencil-ruler`, `measure-horizontal`, `measure-vertical`, `angle`, `hatch`
- Selection and transform: `lasso`, `warp`
- Animation: `keyframe`, `keyframes`

### Changed

- Two new categories: `design` (40 icons) and `effects` (10 icons).

## 0.4.1 - 2026-10-22

**950 icons (no change).** Fixes the dashes on two icons.

### Fixed

- `status-backlog` and `cycle-upcoming`: the dashed outline exported with uneven, shifted dashes that did not match the design. The dashes are now drawn as six separate strokes, centred on the corners, exactly as in Figma.

## 0.4.0 - 2026-10-22

**950 icons (+32).** Wave 1: status and cycle hexagons, Wi-Fi/Bluetooth/battery states, alarm clocks, scan and sparkle, and a few dev icons.

### Added (32)

- Wi-Fi and Bluetooth: `wifi-off`, `wifi-low`, `wifi-medium`, `bluetooth-off`
- Battery: `battery-plus`, `battery-alert`
- Clocks: `alarm-clock-check`, `alarm-clock-snooze`, `alarm-clock-sparkle`
- Status (hexagon): `status-todo`, `status-backlog`, `status-in-progress`, `status-in-review`, `status-done`, `status-canceled`, `status-blocked`, `status-duplicate`, `status-pending`
- Cycles (hexagon): `cycle-upcoming`, `cycle-next`, `cycle-current`
- Dev: `issues`, `reviews`, `cloud-terminal`, `cloud-code`
- Scan and shapes: `scan-data`, `sparkle-large`
- Other: `calculator`, `edit-squircle`, `incognito`, `cctv`, `clipboard-type`

### Changed

- `tablet-1` and `tablet-2` are now in the `device` category (they were in `object`), next to `smartphone`.

## 0.3.1 - 2026-10-06

No icon changes.

### Changed

- `icons.json` now records when each icon first shipped (`added`) and the date of every icon-adding release (`releases`). The website uses this for a small "New" dot on newly added icons. A renamed icon keeps the version of its old name.

## 0.3.0 - 2026-10-05

New icons, a clearer naming scheme and a tidier set of categories. 918 icons, listed in `icons.json`.

### Added (6)

- `arrow-up-to-line`, `arrow-down-to-line`, `arrow-left-to-line`, `arrow-right-to-line`
- `dots-grid` (3x3 dots, the usual "apps" icon)
- `dot` (solid 6px disc)

### Renamed (32)

The container (circle or squircle) now comes right after the subject, and diagonals use words instead of `bl`, `br`, `tl`, `tr`. The old names still work: they are kept as search aliases in `icons.json`, so search and existing links keep finding the icons.

- `arrow-{up,down,left,right}-circle` and `-squircle` are now `arrow-circle-{up,down,left,right}` and `arrow-squircle-{up,down,left,right}`
- `arrow-{tl,tr,bl,br}-circle` and `-squircle` are now `arrow-circle-{up-left,up-right,down-left,down-right}` and `arrow-squircle-{...}`
- `chevron-{up,down,left,right}-circle` and `-squircle` are now `chevron-circle-{...}` and `chevron-squircle-{...}`
- `diamond-shape-arrow-{tl,tr,bl,br}` are now `diamond-shape-arrow-{up-left,up-right,down-left,down-right}`
- `rotate-{left,right}-squircle` and `rotate-{left,right}-squircle-2` are now `rotate-squircle-{left,right}` and `rotate-squircle-{left,right}-2`

### Changed

- Categories reworked (93 icons moved): `misc` is gone, its icons moved to better homes (device, commerce, object, arrow, action, feedback and others), and there is a new `shape` category. The five cloud-with-modifier icons that belong to cloud storage (`cloud-check`, `cloud-upload` and so on) moved from weather to `dev`; `sun` and `moon` are in weather; the `quill` icons are in action. 19 categories in total.

### Fixed

- `stack-small`: the left and right points of the diamond are sharp again, like `stack`, instead of rounded into a blob.

### Figma file

- Layers in all icon frames now use the Scale constraint, so resized instances scale cleanly. SVGs are unchanged by this.

## 0.2.0 - 2026-10-03

All icons redrawn on the V2 spec. This is a visible change to every icon (allowed before 1.0).

- Every icon was redrawn by hand: 20x20 live area (2px padding), 2.5 base corner radius, same 2px stroke with round caps and joins.
- 912 icons, listed in `icons.json`: 261 new and 651 replaced.
- Renamed: `chat-close` is now `chat-x`, `seo` is now `search-bar`.
- Strokes use `currentColor`, so icons follow the text colour.

## 0.1.0 - 2026-10-01

First release of the free icon set.

- 644 icons in `icons/`, listed in `icons.json` (name, display name, category, tags, aliases, keywords).
- MIT licensed, see LICENSE.
- The roooks.xyz website builds from this release.
